// Guided questions over the existing authored encounter and its unchanged save format.
// Bundles perform only the checks named in the selected choice. Returned frames are
// already-obtained presentation snapshots; playing or skipping them performs no care.
import {storyAction,storyView,restoreStoryRun,STORY_INSPECTIONS} from './story-engine.js';

const choice=(action,value,label,hint)=>({action,value,label,hint});
export function guidedView(s){
  const view=storyView(s);
  let question='',choices=view.choices;
  if(s.phase==='report'||s.phase==='observe'){
    question=s.phase==='report'?'Evelyn is harder to wake. What do we do first?':'We have some findings. What should we check next?';
    choices=[
      choice('guided-assess',null,s.phase==='report'?'Check her now and call for help':'Finish checking her with the team','Check responsiveness, airway/breathing, perfusion and repeat BP.'),
      choice('decide','wait-line','Get the A-line ready first','Consider what Evelyn needs immediately.')
    ];
  }else if(s.phase==='decision'){
    question='Repeat MAP 54, drowsy, cool hands. What matters most now?';
    choices=[
      choice('decide','support','She needs the team and ordered support now','Use the findings and the active prescription.'),
      choice('decide','wait-line','Get the A-line ready first','Does monitoring address the immediate need?'),
      choice('decide','watch','Let’s wait and see if she improves','Consider all the bedside findings.')
    ];
  }else if(s.phase==='response'){
    question='Before we start, what needs to match?';
    choices=[choice('respond','verify-start','The patient, prescription, medication and IV','I verify all four checks, then start the ordered support.')];
  }else if(s.phase==='reassess'){
    question='Support is running. How do we know how she is doing?';
    choices=[
      choice('guided-recheck',null,'Reassess her and obtain a fresh pressure','Check her response, IV site and new BP/HR.'),
      choice('guided-assume',null,'Starting support means she is improving','Does starting support establish its effect?')
    ];
  }else if(s.phase==='handoff'){
    question='MAP 66. Can we call this resolved?';
    choices=[
      choice('finish','continue','No. Keep supporting her and reassessing','Hand off the ongoing checks and plan.'),
      choice('finish','resolved','Yes. Her MAP is above 65','Is one improved pressure enough?')
    ];
  }else if(s.phase==='complete')question='What continues after handoff?';
  const line={
    report:'Evelyn, 78, has suspected sepsis. Infection care and initial fluid review are underway. Reported MAP: 54.',
    observe:'Finish checking responsiveness, airway/breathing, perfusion and validated pressure.',
    decision:'Low pressure is accompanied by new drowsiness and weak perfusion.',
    response:'The active prescription is ready. Match all four checks before starting.',
    reassess:'Later in the authored case, obtain the remaining patient, IV-site and pressure findings.',
    handoff:'Fresh check: answers more readily, MAP 66, HR 106. Prior-hour urine stays 18 mL.',
    complete:'Support, BP/rhythm, IV-site and perfusion checks, urine trend and team review continue.'
  }[s.phase];
  // The UI displays result.text as local retry feedback; prompt narration stays stable.
  return {...view,speaker:s.finished?view.speaker:'Preceptor',question,line,feedback:view.line,choices};
}
function retry(s,text){
  s.feedback=text;
  return {ok:false,text,changed:false,event:'retry',phase:s.phase,frames:[]};
}
function snapshot(s){
  const view=storyView(s);
  return {...view,facts:[...view.facts],vitals:{...view.vitals},question:'',choices:[],presentation:true};
}
function bundle(s,kind){
  const assessment=kind==='guided-assess';
  if(assessment&&!['report','observe'].includes(s.phase))return retry(s,'The initial assessment is already obtained. Answer the current bedside question.');
  if(!assessment&&s.phase!=='reassess')return retry(s,'Obtain this follow-up after the verified prescription has started.');
  const draft=restoreStoryRun(s);
  if(!draft)return retry(s,'This saved encounter is not valid. Return to a valid saved encounter or start again.');
  const frames=[];
  const perform=(action,value)=>storyAction(draft,action,value);
  if(assessment){
    if(!draft.focus){const r=perform('focus','patient');if(!r.ok)return retry(s,r.text);}
    if(!draft.help){const r=perform('help');if(!r.ok)return retry(s,r.text);}
    for(const item of STORY_INSPECTIONS){
      if(draft.observed.includes(item.id))continue;
      const r=perform('inspect',item.id);if(!r.ok)return retry(s,r.text);
      frames.push(snapshot(draft));
    }
  }else{
    for(const id of ['patient','pressure']){
      if(draft.reassessed.includes(id))continue;
      const r=perform('reassess',id);if(!r.ok)return retry(s,r.text);
      frames.push(snapshot(draft));
    }
  }
  // Commit the user's explicitly selected bundle before presentation begins.
  // No new save fields, queued clinical actions or timer are introduced.
  Object.assign(s,draft);
  return {ok:true,text:s.feedback,changed:true,event:kind,phase:s.phase,frames};
}
export function guidedAction(s,action,value){
  if(action==='guided-assess'||action==='guided-recheck')return bundle(s,action);
  if(action==='guided-assume')return retry(s,'Starting support does not prove improvement. Obtain the patient, IV-site and pressure findings before judging the response.');
  return {...storyAction(s,action,value),frames:[]};
}
