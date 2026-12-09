// Learner progress only. Answers never enact care or change a simulated patient.
import {lesson} from './lesson.mjs';

export const LESSON_VERSION=1;
export const LESSON_SAVE_KEY='shift-icu-quick-tip-v1';

export function createLessonRun(){
  return {version:LESSON_VERSION,lessonId:lesson.id,stepId:lesson.steps[0].id,index:0,
    phase:'question',selected:null,feedback:null,history:[],completed:false};
}
export function restartLesson(){return createLessonRun();}

function answerTransition(state,choice){
  const event={type:'answer',stepId:state.stepId,choiceId:choice.id,correct:choice.correct};
  return {...state,phase:choice.correct?'explain':'question',selected:choice.id,feedback:choice.why,
    history:[...state.history,event]};
}
function advanceTransition(state){
  const history=[...state.history,{type:'advance',stepId:state.stepId}];
  if(state.index===lesson.steps.length-1)return {...state,phase:'complete',selected:null,feedback:null,completed:true,history};
  const index=state.index+1;
  return {...state,index,stepId:lesson.steps[index].id,phase:'question',selected:null,feedback:null,history};
}
const record=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);

// Replay the learning events, then compare every saved progress field. A claimed
// index, explanation or completion flag cannot replace the required answer/advance.
export function restoreLessonRun(raw){
  if(!record(raw)||raw.version!==LESSON_VERSION||raw.lessonId!==lesson.id||!Array.isArray(raw.history))return null;
  let replay=createLessonRun();
  for(const event of raw.history){
    if(!record(event)||event.stepId!==replay.stepId)return null;
    if(event.type==='answer'){
      if(replay.phase!=='question')return null;
      const choice=lesson.steps[replay.index].choices.find(item=>item.id===event.choiceId);
      if(!choice||typeof event.correct!=='boolean'||event.correct!==choice.correct)return null;
      replay=answerTransition(replay,choice);
    }else if(event.type==='advance'){
      if(replay.phase!=='explain')return null;
      replay=advanceTransition(replay);
    }else return null;
  }
  for(const key of ['stepId','index','phase','selected','feedback','completed'])if(raw[key]!==replay[key])return null;
  return replay;
}

export function chooseAnswer(state,choiceId){
  const checked=restoreLessonRun(state);
  if(!checked||checked.phase!=='question')return state;
  const choice=lesson.steps[checked.index].choices.find(item=>item.id===choiceId);
  if(!choice)return state;
  return answerTransition(checked,choice);
}
export function advanceLesson(state){
  const checked=restoreLessonRun(state);
  if(!checked||checked.phase!=='explain')return state;
  return advanceTransition(checked);
}
