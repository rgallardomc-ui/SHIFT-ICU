import test from 'node:test';
import assert from 'node:assert/strict';
import {lesson} from '../mobile/lesson.mjs';
import {createLessonRun,restoreLessonRun,chooseAnswer,advanceLesson,restartLesson,LESSON_SAVE_KEY} from '../mobile/lesson-engine.mjs';

const correctFor=index=>lesson.steps[index].choices.find(choice=>choice.correct);
function atStep(index){let state=createLessonRun();for(let i=0;i<index;i++)state=advanceLesson(chooseAnswer(state,correctFor(i).id));return state;}
function freezeRun(state){Object.freeze(state.history);for(const event of state.history)Object.freeze(event);return Object.freeze(state);}

test('quick tip begins at the known lesson first question with learner-only state and a separate save key',()=>{
  const state=createLessonRun();assert.equal(state.version,1);assert.equal(state.lessonId,lesson.id);assert.equal(state.stepId,lesson.steps[0].id);
  assert.equal(state.index,0);assert.equal(state.phase,'question');assert.equal(state.completed,false);assert.equal(state.selected,null);assert.equal(state.feedback,null);assert.deepEqual(state.history,[]);
  assert.notEqual(LESSON_SAVE_KEY,'shift-icu-story-v1');assert.notEqual(LESSON_SAVE_KEY,'shift-icu-pocket-v1');
  assert.equal('patient' in state,false);assert.equal('timer' in state,false);
});
test('every incorrect answer retains its reply and explanation at the same question, and cannot advance',()=>{
  for(let i=0;i<lesson.steps.length;i++){
    const step=lesson.steps[i],wrong=step.choices.filter(choice=>!choice.correct);assert.ok(wrong.length>0);
    for(const choice of wrong){
      const before=freezeRun(atStep(i)),saved=JSON.stringify(before),after=chooseAnswer(before,choice.id);
      assert.notEqual(after,before);assert.equal(JSON.stringify(before),saved);assert.equal(after.index,i);assert.equal(after.phase,'question');assert.equal(after.completed,false);
      assert.equal(after.selected,choice.id);assert.equal(after.feedback,choice.why);assert.equal(advanceLesson(after),after);
      assert.deepEqual(after.history.at(-1),{type:'answer',stepId:step.id,choiceId:choice.id,correct:false});
      assert.ok(restoreLessonRun(after));
    }
  }
});
test('retrying after an incorrect answer can earn an explanation without losing the earlier reply history',()=>{
  for(let i=0;i<lesson.steps.length;i++){
    const wrong=lesson.steps[i].choices.find(choice=>!choice.correct),correct=correctFor(i);
    const first=chooseAnswer(atStep(i),wrong.id),second=chooseAnswer(first,correct.id);
    assert.equal(first.phase,'question');assert.equal(second.phase,'explain');assert.equal(second.index,i);assert.equal(second.completed,false);
    assert.equal(second.selected,correct.id);assert.equal(second.feedback,correct.why);assert.equal(second.history.length,first.history.length+1);
    assert.deepEqual(second.history.slice(0,-1),first.history);
  }
});
test('each correct answer opens explanation and requires an explicit advance to move or complete',()=>{
  let state=createLessonRun();
  for(let i=0;i<lesson.steps.length;i++){
    assert.equal(state.index,i);assert.equal(state.phase,'question');assert.equal(advanceLesson(state),state);
    const answered=chooseAnswer(freezeRun(state),correctFor(i).id);assert.equal(answered.phase,'explain');assert.equal(answered.index,i);assert.equal(answered.completed,false);
    assert.equal(chooseAnswer(answered,correctFor(i).id),answered);
    state=advanceLesson(freezeRun(answered));assert.equal(state.selected,null);assert.equal(state.feedback,null);
    if(i<lesson.steps.length-1){assert.equal(state.index,i+1);assert.equal(state.phase,'question');assert.equal(state.stepId,lesson.steps[i+1].id);}
  }
  assert.equal(state.phase,'complete');assert.equal(state.completed,true);assert.equal(state.index,lesson.steps.length-1);assert.equal(state.history.filter(e=>e.type==='advance').length,lesson.steps.length);
});
test('unknown choices, answers during explanation and actions after completion never change progress',()=>{
  const initial=createLessonRun();assert.equal(chooseAnswer(initial,'not-a-choice'),initial);assert.equal(chooseAnswer(initial,undefined),initial);
  let state=chooseAnswer(initial,correctFor(0).id);assert.equal(chooseAnswer(state,lesson.steps[0].choices.find(choice=>!choice.correct).id),state);
  while(!state.completed){if(state.phase==='question')state=chooseAnswer(state,correctFor(state.index).id);else state=advanceLesson(state);}
  const saved=JSON.stringify(state);assert.equal(advanceLesson(state),state);assert.equal(chooseAnswer(state,correctFor(state.index).id),state);assert.equal(JSON.stringify(state),saved);
});
test('save roundtrips preserve every wrong reply, explanation, explicit advance and final completion',()=>{
  let state=createLessonRun();
  for(let i=0;i<lesson.steps.length;i++){
    for(const choice of lesson.steps[i].choices.filter(choice=>!choice.correct)){
      state=chooseAnswer(state,choice.id);const restored=restoreLessonRun(JSON.parse(JSON.stringify(state)));assert.deepEqual(restored,state);assert.notEqual(restored.history,state.history);state=restored;
    }
    state=chooseAnswer(state,correctFor(i).id);assert.deepEqual(restoreLessonRun(state),state);
    state=advanceLesson(state);assert.deepEqual(restoreLessonRun(state),state);
  }
});
test('restore rejects unknown lesson, step, schema and inconsistent saved progress',()=>{
  const initial=createLessonRun();
  for(const raw of [null,{},[],{...initial,version:2},{...initial,lessonId:'different-lesson'},{...initial,stepId:'unknown-step'},{...initial,index:1},{...initial,index:'0'},{...initial,phase:'explain'},{...initial,phase:'complete',completed:true},{...initial,selected:correctFor(0).id},{...initial,feedback:'invented'},{...initial,completed:'false'},{...initial,history:null}])assert.equal(restoreLessonRun(raw),null);
  const answered=chooseAnswer(initial,correctFor(0).id);assert.equal(restoreLessonRun({...answered,selected:null}),null);assert.equal(restoreLessonRun({...answered,phase:'question'}),null);
});
test('restore rejects forged or reordered history that skips the correct-answer and advance sequence',()=>{
  const initial=createLessonRun(),step=lesson.steps[0],correct=correctFor(0),wrong=step.choices.find(choice=>!choice.correct);
  const malformedHistories=[
    [{type:'advance',stepId:step.id}],
    [{type:'answer',stepId:step.id,choiceId:'unknown',correct:true}],
    [{type:'answer',stepId:step.id,choiceId:wrong.id,correct:true}],
    [{type:'answer',stepId:step.id,choiceId:correct.id,correct:false}],
    [{type:'answer',stepId:lesson.steps[1].id,choiceId:correctFor(1).id,correct:true}],
    [{type:'answer',stepId:step.id,choiceId:correct.id,correct:true},{type:'answer',stepId:step.id,choiceId:correct.id,correct:true}],
    [{type:'answer',stepId:step.id,choiceId:wrong.id,correct:false},{type:'advance',stepId:step.id}],
    [{type:'skip',stepId:step.id}],
    [null]
  ];
  for(const history of malformedHistories)assert.equal(restoreLessonRun({...initial,history}),null);
  const valid=atStep(1);assert.equal(restoreLessonRun({...valid,history:valid.history.slice(1)}),null);
});
test('direct actions cannot use a forged phase or index to bypass persisted learning prerequisites',()=>{
  const initial=createLessonRun(),forged={...initial,phase:'explain',selected:correctFor(0).id,feedback:correctFor(0).why};
  assert.equal(advanceLesson(forged),forged);assert.equal(chooseAnswer(forged,correctFor(0).id),forged);
  const skipped={...initial,index:1,stepId:lesson.steps[1].id};assert.equal(chooseAnswer(skipped,correctFor(1).id),skipped);
});
test('restart returns independent clean learner progress without modifying the prior lesson',()=>{
  const previous=chooseAnswer(atStep(1),correctFor(1).id),saved=JSON.stringify(previous),fresh=restartLesson();
  assert.deepEqual(fresh,createLessonRun());assert.equal(JSON.stringify(previous),saved);assert.notEqual(fresh.history,previous.history);
});
