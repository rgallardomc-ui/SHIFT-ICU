// Authored decision encounter. No timer, movement, dose controls or physiology model.
// Clinical facts are shared with the existing reviewed Evelyn bedside episode.
import {POCKET_ORDER,POCKET_ASSESS} from './pocket-engine.js';

export const STORY_VERSION=1;
export const STORY_SAVE_KEY='shift-icu-story-v1';
export const STORY_CASE=Object.freeze({
  name:'Evelyn Reed',age:78,id:'SIM-078',title:'Pressure Drop',
  context:'Suspected septic shock. Infection care and initial fluid/responsiveness review are already underway.',
  order:POCKET_ORDER,
  scope:'Fictional authored encounter. This is not a clinical protocol or competency assessment.'
});
export const STORY_REPORT_CHOICES=Object.freeze([
  {id:'patient',label:'What changed in Evelyn?',hint:'Start with the person.',camera:'face',finding:'She is newly drowsy and slower to answer. Check her directly and call bedside help.'},
  {id:'pressure',label:'How reliable is the pressure?',hint:'Separate a number from a validated finding.',camera:'monitor',finding:'The handoff reports low cuff readings. Check the cuff and repeat the measurement alongside the patient.'},
  {id:'orders',label:'What is already underway?',hint:'Understand the current plan.',camera:'team',finding:'Infection care and initial fluid review are underway. An active norepinephrine prescription is ready for verification.'}
]);
export const STORY_INSPECTIONS=Object.freeze(POCKET_ASSESS.map(item=>Object.freeze({
  ...item,camera:{mental:'face',breathing:'chest',perfusion:'wide',pressure:'monitor'}[item.id],
  label:{mental:'Speak to Evelyn',breathing:'Check airway + breathing',perfusion:'Check perfusion',pressure:'Validate the pressure'}[item.id]
})));
const INSPECT_IDS=STORY_INSPECTIONS.map(x=>x.id);
const FOCUS_IDS=STORY_REPORT_CHOICES.map(x=>x.id);
const RECHECK_IDS=['patient','pressure'];
const CAMERAS=['wide','face','chest','monitor','pump','team'];
const PHASES=['report','observe','decision','response','reassess','handoff','complete'];
const ACTIONS=['help','focus','inspect','decide','respond','reassess','finish'];
const OPENING='Evelyn, 78, is harder to wake. Her last reported MAP is 54. Infection care and initial fluid review are already underway.';
const completeObservations=s=>INSPECT_IDS.every(id=>s.observed.includes(id));
const completeRecheck=s=>RECHECK_IDS.every(id=>s.reassessed.includes(id));
function phaseFor(s){
  if(s.finished)return 'complete';
  if(!s.focus)return 'report';
  if(!completeObservations(s))return 'observe';
  if(!s.plan)return 'decision';
  if(!s.support)return 'response';
  if(!completeRecheck(s))return 'reassess';
  return 'handoff';
}
export function createStoryRun(){
  return {version:STORY_VERSION,phase:'report',focus:null,observed:[],help:false,plan:false,
    verified:false,support:false,reassessed:[],finished:false,
    patient:{MAP:54,HR:118,UO:18},camera:'wide',speaker:'Handoff RN',feedback:OPENING,history:[]};
}
function reply(s,text,ok=true,event='feedback',changed=false){s.feedback=text;return {ok,text,event,changed,phase:s.phase};}
function accept(s,action,value,text,camera=s.camera,speaker='You'){
  s.camera=camera;s.speaker=speaker;s.phase=phaseFor(s);
  s.history.push({action,value:value??null,text});
  if(s.history.length>80)s.history.splice(0,s.history.length-80);
  return reply(s,text,true,action,true);
}
const reject=(s,text)=>reply(s,text,false,'retry');
const repeat=(s,text)=>reply(s,text,true,'repeat');

export function storyAction(s,action,value){
  if(action==='help'){
    if(s.help)return repeat(s,'Bedside help is here. Share new findings and keep reassessing Evelyn.');
    s.help=true;return accept(s,'help',null,'I’m coming to the bedside. Keep checking Evelyn; you do not need to finish a checklist before calling.','team','Charge RN');
  }
  if(s.finished)return reject(s,'This encounter is complete. Start a fresh encounter to replay.');
  if(action==='focus'){
    const choice=STORY_REPORT_CHOICES.find(x=>x.id===value);
    if(!choice)return reject(s,'Choose a focus for the handoff.');
    if(s.focus)return repeat(s,'The handoff is available in your findings. Continue the bedside encounter.');
    s.focus=value;return accept(s,'focus',value,choice.finding,choice.camera,'Handoff RN');
  }
  if(action==='inspect'){
    const finding=STORY_INSPECTIONS.find(x=>x.id===value);
    if(!finding)return reject(s,'Choose a bedside observation.');
    if(!s.focus)return reject(s,'Hear the short handoff, then check Evelyn directly. Help is available now.');
    if(s.support)return reject(s,'Support is underway. Use the fresh reassessment choices to obtain new findings.');
    s.camera=finding.camera;s.speaker='Bedside observation';
    if(s.observed.includes(value))return repeat(s,finding.finding);
    s.observed.push(value);return accept(s,'inspect',value,finding.finding,finding.camera,'Bedside observation');
  }
  if(action==='decide'){
    if(!['support','wait-line','watch'].includes(value))return reject(s,'Choose how to respond to the bedside findings.');
    if(s.plan)return repeat(s,'The team plan is in progress. Verify the prescribed support and obtain the follow-up.');
    if(value==='wait-line')return reject(s,'An A-line improves monitoring; it does not treat poor perfusion. Needed prescribed support must not wait for setup.');
    if(value==='watch')return reject(s,'New drowsiness, weak perfusion and confirmed low pressure need bedside review. A monitor number alone cannot settle the concern.');
    if(!completeObservations(s)){
      const missing=STORY_INSPECTIONS.filter(x=>!s.observed.includes(x.id)).map(x=>x.name.toLowerCase()).join(', ');
      return reject(s,`Call help now if needed. Before starting this case’s support, obtain: ${missing}.`);
    }
    // The selected choice explicitly calls the team; an earlier HELP call is not mandatory.
    s.help=true;s.plan=true;
    return accept(s,'decide','support','The findings suggest poor perfusion in this case. We’ll verify the existing prescription together; the A-line can follow.','team','Bedside team');
  }
  if(action==='respond'){
    if(!['verify-start','review'].includes(value))return reject(s,'Review the case checks or verify and start the active prescription.');
    if(!s.plan||!s.help||!completeObservations(s))return reject(s,'Share the bedside findings and bring the team into the plan first.');
    if(s.support)return repeat(s,'Prescribed support continues. Obtain the authored follow-up; a response is not assumed.');
    if(value==='review'){
      s.camera='pump';s.speaker='Bedside team';
      return repeat(s,'Verify Evelyn and allergies, active order, correct premix, patent systemic IV/site and the locked pump before starting.');
    }
    s.verified=true;s.support=true;
    return accept(s,'respond','verify-start','Checks verified; prescribed support started. Later, during continuing support, obtain a fresh patient and pressure check.','wide','Authored scene transition');
  }
  if(action==='reassess'){
    if(!RECHECK_IDS.includes(value))return reject(s,'Obtain the fresh patient check and the new pressure reading.');
    if(!s.support||!s.verified)return reject(s,'The follow-up belongs after the verified prescription has started.');
    const text=value==='patient'
      ?'Fresh check: Evelyn answers more readily. Air movement is present; no new IV-site pain/swelling. Continue airway, perfusion and access checks.'
      :'Obtained recheck: MAP 66, HR 106 during continuing support. Prior-hour urine remains 18 mL; this is not proof of resolved shock.';
    s.camera=value==='patient'?'face':'monitor';s.speaker='Obtained reassessment';
    if(s.reassessed.includes(value))return repeat(s,text);
    s.reassessed.push(value);
    if(value==='pressure'){s.patient.MAP=66;s.patient.HR=106;}
    return accept(s,'reassess',value,text,s.camera,'Obtained reassessment');
  }
  if(action==='finish'){
    if(!['continue','resolved'].includes(value))return reject(s,'Choose what the ongoing-care handoff should say.');
    if(!s.support||!s.verified||!completeRecheck(s))return reject(s,'Obtain both the fresh patient check and the pressure reading before handoff.');
    if(value==='resolved')return reject(s,'A better MAP during support does not establish resolved shock. Continue the prescribed support, monitoring and team plan.');
    s.finished=true;
    return accept(s,'finish','continue','Ongoing support handed off: BP/rhythm, IV site, perfusion and urine trend still need review. Evelyn is supported; care continues.','wide','Ongoing-care handoff');
  }
  return reject(s,'Choose one of the available bedside actions.');
}

export function storyObjective(s){
  return {report:'Hear the handoff',observe:'Look at Evelyn',decision:'Choose the priority',response:'Verify prescribed support',reassess:'Obtain the follow-up',handoff:'Hand off ongoing care',complete:'Encounter complete'}[s.phase];
}
function choicesFor(s){
  if(s.phase==='report')return STORY_REPORT_CHOICES.map(x=>({action:'focus',value:x.id,label:x.label,hint:x.hint}));
  if(s.phase==='observe')return STORY_INSPECTIONS.map(x=>({action:'inspect',value:x.id,label:x.label,hint:s.observed.includes(x.id)?'Finding obtained · tap to review':'Obtain this finding',done:s.observed.includes(x.id)}));
  if(s.phase==='decision')return [
    {action:'decide',value:'support',label:'Escalate + prepare support',hint:'Use the findings and existing prescription.'},
    {action:'decide',value:'wait-line',label:'Get the A-line ready first',hint:'Would better monitoring address the immediate need?'},
    {action:'decide',value:'watch',label:'Observe before escalating',hint:'Consider the findings together.'}
  ];
  if(s.phase==='response')return [
    {action:'respond',value:'verify-start',label:'Verify checks + start prescription',hint:'Patient/allergy/order · premix · IV/site · locked pump'},
    {action:'respond',value:'review',label:'Review the safety checks',hint:'Read the active case setup again.'}
  ];
  if(s.phase==='reassess')return [
    {action:'reassess',value:'patient',label:'Reassess Evelyn + IV site',hint:s.reassessed.includes('patient')?'Fresh bedside check obtained':'Obtain a new bedside check.',done:s.reassessed.includes('patient')},
    {action:'reassess',value:'pressure',label:'Obtain the new BP + HR',hint:s.reassessed.includes('pressure')?'New pressure check obtained':'The last displayed check is not a new reading.',done:s.reassessed.includes('pressure')}
  ];
  if(s.phase==='handoff')return [
    {action:'finish',value:'continue',label:'Continue support + team review',hint:'Hand off what still needs watching.'},
    {action:'finish',value:'resolved',label:'Call the shock resolved',hint:'Does the new MAP establish that?'}
  ];
  return [];
}
export function storyView(s){
  const verifiedPressure=s.observed.includes('pressure'),freshPressure=s.reassessed.includes('pressure');
  let facts=[];
  if(s.phase==='report')facts=['Evelyn Reed · 78 · SIM-078','Suspected septic shock · existing care underway'];
  else if(s.phase==='response')facts=[
    'Evelyn SIM-078 · verify patient, allergy + active Rx',
    'Norepinephrine 16 mcg/mL · 4 mg/250 mL D5W',
    'Prescribed systemic PIV · patent; no pain/swelling',
    'Pump locked to active prescription · case MAP goal 65'
  ];
  else if(s.phase==='reassess'||s.phase==='handoff'||s.phase==='complete')facts=[
    'Prescribed support continues',
    freshPressure?'Fresh obtained MAP 66 · HR 106':'Last validated MAP 54 · HR 118',
    'Urine 18 mL · previous hour, unchanged'
  ];
  else facts=[
    s.observed.includes('mental')?'New drowsiness observed':'Mental state: not yet checked',
    s.observed.includes('perfusion')?'Cool/mottled hands · weak pulse':'Perfusion: not yet checked',
    verifiedPressure?'Repeat pressure confirms MAP 54':'Reported MAP 54 · validate at bedside'
  ];
  const progress={report:0,observe:10+s.observed.length*10,decision:50,response:60,reassess:75+s.reassessed.length*8,handoff:95,complete:100}[s.phase];
  return {chapter:storyObjective(s),phase:s.phase,camera:s.camera,speaker:s.speaker,line:s.feedback,
    choices:choicesFor(s),facts,vitals:{...s.patient},vitalsLabel:freshPressure?'OBTAINED RECHECK':verifiedPressure?'VALIDATED CHECK':'HANDOFF REPORT',
    support:s.support,help:s.help,progress,finished:s.finished,
    patientState:s.reassessed.includes('patient')?'more-responsive':'drowsy',
    arterialAvailable:false,scope:STORY_CASE.scope};
}
export function storySummary(s){
  return {complete:s.finished,observed:completeObservations(s),supportStarted:s.support,verified:s.verified,reassessed:completeRecheck(s),
    lesson:'Use bedside findings, verify prescribed support and obtain the response. A better pressure is not resolved shock.',
    pending:'Continue prescribed support, BP/rhythm, IV-site and perfusion checks, urine trend and the team plan.'};
}
const validList=(items,allowed)=>Array.isArray(items)&&items.length<=allowed.length&&new Set(items).size===items.length&&items.every(x=>allowed.includes(x));
export function restoreStoryRun(value){
  if(!value||typeof value!=='object'||value.version!==STORY_VERSION||!PHASES.includes(value.phase))return null;
  if(value.focus!==null&&!FOCUS_IDS.includes(value.focus))return null;
  if(!validList(value.observed,INSPECT_IDS)||!validList(value.reassessed,RECHECK_IDS))return null;
  if(['help','plan','verified','support','finished'].some(key=>typeof value[key]!=='boolean'))return null;
  if(!CAMERAS.includes(value.camera)||typeof value.speaker!=='string'||value.speaker.length>80||typeof value.feedback!=='string'||value.feedback.length>600)return null;
  if(!Array.isArray(value.history)||value.history.length>80||value.history.some(x=>!x||!ACTIONS.includes(x.action)||(x.value!==null&&typeof x.value!=='string')||typeof x.text!=='string'||x.text.length>600))return null;
  if(!value.patient||value.patient.UO!==18)return null;
  const fresh=value.reassessed.includes('pressure');
  if(value.patient.MAP!==(fresh?66:54)||value.patient.HR!==(fresh?106:118))return null;
  if(!value.focus&&(value.observed.length||value.plan||value.support||value.reassessed.length))return null;
  if(value.plan&&(!completeObservations(value)||!value.help))return null;
  if(value.support&&(!value.plan||!value.verified||!value.help))return null;
  if(value.verified!==value.support||value.reassessed.length&&!value.support)return null;
  if(value.finished&&(!value.support||!completeRecheck(value)))return null;
  if(value.phase!==phaseFor(value))return null;
  // Return owned, whitelisted data; other game saves and unknown fields are untouched.
  return {version:STORY_VERSION,phase:value.phase,focus:value.focus,observed:[...value.observed],help:value.help,plan:value.plan,
    verified:value.verified,support:value.support,reassessed:[...value.reassessed],finished:value.finished,
    patient:{MAP:value.patient.MAP,HR:value.patient.HR,UO:value.patient.UO},camera:value.camera,speaker:value.speaker,feedback:value.feedback,
    history:value.history.map(x=>({action:x.action,value:x.value,text:x.text}))};
}
