import test from 'node:test';
import assert from 'node:assert/strict';
import {createStoryRun,storyAction as act,storyView,storySummary,restoreStoryRun,STORY_SAVE_KEY,STORY_CASE,STORY_INSPECTIONS} from '../dist/story-engine.js';
import {POCKET_SAVE_KEY,createPocketRun,POCKET_ASSESS,POCKET_ORDER} from '../dist/pocket-engine.js';

function observed(focus='patient'){
  const s=createStoryRun();assert.equal(act(s,'focus',focus).ok,true);
  for(const x of STORY_INSPECTIONS)assert.equal(act(s,'inspect',x.id).ok,true);
  return s;
}
function supported(){const s=observed();assert.equal(act(s,'decide','support').ok,true);assert.equal(act(s,'respond','verify-start').ok,true);return s;}

test('story reuses reviewed case facts and stays separate from every earlier episode save',()=>{
  const s=createStoryRun();assert.notEqual(STORY_SAVE_KEY,POCKET_SAVE_KEY);assert.equal(STORY_CASE.order,POCKET_ORDER);
  assert.deepEqual(STORY_INSPECTIONS.map(({id,name,finding})=>({id,name,finding})),POCKET_ASSESS);
  assert.equal(STORY_CASE.age,78);assert.deepEqual(s.patient,{MAP:54,HR:118,UO:18});
  assert.equal(storyView(s).vitalsLabel,'HANDOFF REPORT');assert.equal(storyView(s).arterialAvailable,false);
  assert.equal('secondsPlayed' in s,false);assert.equal('position' in s,false);assert.equal(restoreStoryRun(createPocketRun()),null);
});
test('help can be requested during report without a checklist, treatment or invented improvement',()=>{
  const s=createStoryRun(),patient={...s.patient};assert.equal(act(s,'help').ok,true);
  assert.equal(s.help,true);assert.equal(s.phase,'report');assert.equal(s.observed.length,0);assert.equal(s.support,false);
  assert.deepEqual(s.patient,patient);const count=s.history.length;act(s,'help');assert.equal(s.history.length,count);
});
test('report lenses change the opening focus without completing observations or treatment',()=>{
  for(const focus of ['patient','pressure','orders']){
    const s=createStoryRun();assert.equal(act(s,'focus',focus).ok,true);assert.equal(s.phase,'observe');
    assert.equal(s.observed.length,0);assert.equal(s.verified,false);assert.equal(s.support,false);
    assert.equal(storyView(s).choices.length,4);
  }
});
test('four inspect choices acquire actual findings in any order and retain the chosen camera',()=>{
  const s=createStoryRun();assert.equal(act(s,'inspect','mental').ok,false);act(s,'focus','orders');
  for(const id of ['pressure','perfusion','breathing','mental'])assert.equal(act(s,'inspect',id).ok,true);
  assert.equal(s.phase,'decision');assert.equal(s.camera,'face');assert.equal(storyView(s).vitalsLabel,'VALIDATED CHECK');
  const count=s.history.length;assert.equal(act(s,'inspect','pressure').ok,true);assert.equal(s.camera,'monitor');assert.equal(s.history.length,count);
  assert.equal(act(s,'inspect','imagined-lab').ok,false);assert.equal(s.observed.length,4);
});
test('premature support requests explain missing findings and never bypass the assessment',()=>{
  const s=createStoryRun();assert.equal(act(s,'respond','verify-start').ok,false);assert.equal(act(s,'reassess','pressure').ok,false);
  act(s,'focus','patient');act(s,'inspect','mental');assert.equal(act(s,'decide','support').ok,false);
  assert.match(s.feedback,/airway \+ breathing/);assert.match(s.feedback,/validate pressure/);
  assert.equal(s.plan,false);assert.equal(s.support,false);assert.equal(s.verified,false);
  act(s,'help');assert.equal(s.help,true);assert.equal(act(s,'decide','support').ok,false);
});
test('judgment alternatives allow local retry without delays, penalties or physiological effects',()=>{
  const s=observed(),patient={...s.patient};
  assert.equal(act(s,'decide','wait-line').ok,false);assert.match(s.feedback,/must not wait/);
  assert.equal(act(s,'decide','watch').ok,false);assert.equal(s.phase,'decision');assert.deepEqual(s.patient,patient);
  assert.equal(act(s,'decide','support').ok,true);assert.equal(s.help,true);assert.equal(s.plan,true);
  assert.equal(s.phase,'response');assert.equal(s.support,false);assert.equal(s.verified,false);
});
test('team response shows explicit case checks and only verify-start begins prescribed support',()=>{
  const s=observed();act(s,'decide','support');const view=storyView(s),facts=view.facts.join(' ');
  for(const pattern of [/SIM-078/,/allergy/,/active Rx/,/16 mcg\/mL/,/4 mg\/250 mL D5W/,/systemic PIV/,/patent/,/pain\/swelling/,/Pump locked/])assert.match(facts,pattern);
  assert.equal(act(s,'respond','review').ok,true);assert.equal(s.support,false);assert.equal(s.verified,false);
  assert.equal(act(s,'respond','increase-dose').ok,false);assert.equal(act(s,'respond','verify-start').ok,true);
  assert.equal(s.phase,'reassess');assert.equal(s.verified,true);assert.equal(s.support,true);assert.deepEqual(s.patient,{MAP:54,HR:118,UO:18});
  assert.equal(s.reassessed.length,0);assert.match(s.feedback,/Later/);
});
test('obtained patient and pressure rechecks remain distinct in either order',()=>{
  for(const order of [['patient','pressure'],['pressure','patient']]){
    const s=supported();assert.equal(act(s,'reassess',order[0]).ok,true);assert.equal(s.phase,'reassess');
    assert.deepEqual(s.patient,order[0]==='pressure'?{MAP:66,HR:106,UO:18}:{MAP:54,HR:118,UO:18});
    assert.equal(storyView(s).patientState,order[0]==='patient'?'more-responsive':'drowsy');
    if(order[0]==='patient'){assert.match(s.feedback,/Air movement is present/);assert.match(s.feedback,/no new IV-site pain\/swelling/);}
    assert.equal(act(s,'finish','continue').ok,false);assert.equal(act(s,'reassess',order[1]).ok,true);assert.equal(s.phase,'handoff');
    assert.equal(s.patient.UO,18);assert.equal(storyView(s).vitalsLabel,'OBTAINED RECHECK');
    assert.match(storyView(s).facts.join(' '),/previous hour, unchanged/);
  }
});
test('completion requires the obtained response and a truthful ongoing-care handoff',()=>{
  const s=supported();assert.equal(act(s,'finish','continue').ok,false);
  act(s,'reassess','patient');act(s,'reassess','pressure');assert.equal(act(s,'finish','resolved').ok,false);assert.equal(s.finished,false);
  assert.equal(act(s,'finish','continue').ok,true);assert.equal(s.phase,'complete');assert.equal(storySummary(s).complete,true);
  assert.match(storySummary(s).pending,/Continue prescribed support/);assert.equal(storyView(s).progress,100);
  const patient={...s.patient},events=s.history.length;assert.equal(act(s,'respond','verify-start').ok,false);assert.equal(act(s,'inspect','pressure').ok,false);
  assert.deepEqual(s.patient,patient);assert.equal(s.history.length,events);
});
test('duplicate selections cannot start support twice or obtain extra improvements',()=>{
  const s=supported(),events=s.history.length;act(s,'respond','verify-start');assert.equal(s.history.length,events);
  act(s,'reassess','pressure');const count=s.history.length;act(s,'reassess','pressure');
  assert.equal(s.history.length,count);assert.deepEqual(s.reassessed,['pressure']);assert.equal(s.patient.MAP,66);assert.equal(s.patient.UO,18);
});
test('saving and restoring each stage preserves progress without running hidden work',()=>{
  let s=createStoryRun();const actions=[['help'],['focus','pressure'],...STORY_INSPECTIONS.map(x=>['inspect',x.id]),['decide','support'],['respond','review'],['respond','verify-start'],['reassess','patient'],['reassess','pressure'],['finish','continue']];
  for(const [action,value] of actions){assert.equal(act(s,action,value).ok,true);const before=JSON.parse(JSON.stringify(s)),restored=restoreStoryRun(before);assert.deepEqual(restored,s);assert.deepEqual(storyView(restored),storyView(s));assert.notEqual(restored.observed,s.observed);s=restored;}
});
test('restore rejects malformed saves and impossible clinical progress',()=>{
  const s=createStoryRun();for(const value of [null,{}, {...s,version:7},{...s,phase:'complete'},{...s,focus:'unknown'},{...s,observed:['mental','mental']},{...s,patient:{MAP:66,HR:106,UO:18}},{...s,help:'true'},{...s,history:null}])assert.equal(restoreStoryRun(value),null);
  const active=supported();assert.equal(restoreStoryRun({...active,verified:false}),null);assert.equal(restoreStoryRun({...active,help:false}),null);
  assert.equal(restoreStoryRun({...active,observed:['mental']}),null);assert.equal(restoreStoryRun({...active,reassessed:['pressure']}),null);
  assert.equal(restoreStoryRun({...active,patient:{...active.patient,UO:40}}),null);
  assert.equal(restoreStoryRun({...active,finished:true,phase:'complete'}),null);
});
test('view choices always carry an actionable contract and never fabricate an arterial channel',()=>{
  const s=createStoryRun();const seen=[];
  const actions=[['focus','patient'],...STORY_INSPECTIONS.map(x=>['inspect',x.id]),['decide','support'],['respond','verify-start'],['reassess','pressure'],['reassess','patient'],['finish','continue']];
  for(const pair of [null,...actions]){
    if(pair)act(s,...pair);const v=storyView(s);seen.push(v.progress);
    assert.ok(['wide','face','chest','monitor','pump','team'].includes(v.camera));assert.equal(v.arterialAvailable,false);
    assert.ok(v.progress>=0&&v.progress<=100);assert.equal(typeof v.chapter,'string');assert.equal(typeof v.line,'string');
    for(const choice of v.choices){assert.equal(typeof choice.action,'string');assert.equal(typeof choice.value,'string');assert.equal(typeof choice.label,'string');}
  }
  assert.deepEqual([...seen].sort((a,b)=>a-b),seen);
});
