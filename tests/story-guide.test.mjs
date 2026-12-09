import test from 'node:test';
import assert from 'node:assert/strict';
import {createStoryRun,storyAction,restoreStoryRun,storySummary,STORY_INSPECTIONS} from '../dist/story-engine.js';
import {guidedAction as act,guidedView} from '../dist/story-guide.js';

const clinical=s=>({...s,feedback:undefined});
function assessed(){const s=createStoryRun();assert.equal(act(s,'guided-assess').ok,true);return s;}
function supported(){const s=assessed();act(s,'decide','support');assert.equal(act(s,'respond','verify-start').ok,true);return s;}

test('guided encounter finishes through five explicit decisions without camera-driven clinical work',()=>{
  const s=createStoryRun();
  const actions=[['guided-assess'],['decide','support'],['respond','verify-start'],['guided-recheck'],['finish','continue']];
  for(const [action,value] of actions){
    const view=guidedView(s);assert.ok(view.question.endsWith('?'));assert.ok(view.choices.some(c=>c.action===action&&(value===undefined||c.value===value)));
    assert.equal(act(s,action,value).ok,true);assert.ok(restoreStoryRun(JSON.parse(JSON.stringify(s))));
  }
  assert.equal(s.finished,true);assert.equal(storySummary(s).complete,true);assert.equal(s.patient.MAP,66);assert.equal(s.patient.UO,18);
});
test('initial question makes the bundled intent explicit and records all four obtained observations immediately',()=>{
  const s=createStoryRun(),view=guidedView(s),c=view.choices.find(x=>x.action==='guided-assess');
  assert.match(c.label,/call for help/i);assert.match(c.hint,/responsiveness/i);assert.match(c.hint,/airway\/breathing/);assert.match(c.hint,/perfusion/);assert.match(c.hint,/repeat BP/);
  const result=act(s,'guided-assess');assert.equal(s.help,true);assert.equal(s.focus,'patient');assert.equal(s.phase,'decision');
  assert.deepEqual(s.observed,STORY_INSPECTIONS.map(x=>x.id));assert.equal(s.support,false);assert.equal(s.plan,false);assert.equal(s.verified,false);
  assert.equal(result.frames.length,4);assert.deepEqual(result.frames.map(x=>x.camera),['face','chest','wide','monitor']);
  for(let i=0;i<4;i++){assert.equal(result.frames[i].line,STORY_INSPECTIONS[i].finding);assert.deepEqual(result.frames[i].choices,[]);assert.equal(result.frames[i].presentation,true);assert.equal(result.frames[i].arterialAvailable,false);}
  assert.equal(result.frames[0].vitalsLabel,'HANDOFF REPORT');assert.equal(result.frames[3].vitalsLabel,'VALIDATED CHECK');
});
test('presentation snapshots are detached and skipping all frames retains already-saved acquired findings',()=>{
  const s=createStoryRun(),result=act(s,'guided-assess'),saved=JSON.stringify(s);
  result.frames[0].vitals.MAP=999;result.frames[0].facts.push('test-only');
  assert.equal(s.patient.MAP,54);assert.equal(result.frames[1].vitals.MAP,54);assert.equal(JSON.stringify(s),saved);
  const restored=restoreStoryRun(JSON.parse(saved));assert.deepEqual(restored,s);assert.equal(guidedView(restored).phase,'decision');
});
test('old partially observed saves retain focus and accepted work; guided assessment only obtains missing checks',()=>{
  const old=createStoryRun();storyAction(old,'focus','orders');storyAction(old,'inspect','pressure');storyAction(old,'inspect','mental');
  const s=restoreStoryRun(JSON.parse(JSON.stringify(old))),history=s.history.map(x=>({...x}));
  assert.equal(guidedView(s).choices.find(x=>x.action==='guided-assess').label,'Finish checking her with the team');
  const result=act(s,'guided-assess');assert.equal(s.focus,'orders');assert.equal(s.help,true);assert.equal(s.phase,'decision');
  assert.equal(result.frames.length,2);assert.deepEqual(result.frames.map(x=>x.camera),['chest','wide']);
  assert.deepEqual(s.history.slice(0,history.length),history);assert.equal(s.history.filter(x=>x.action==='inspect'&&x.value==='pressure').length,1);
  assert.equal(s.history.filter(x=>x.action==='inspect'&&x.value==='mental').length,1);assert.ok(restoreStoryRun(s));
});
test('HELP remains immediate and standalone before any guided answer',()=>{
  const s=createStoryRun(),result=act(s,'help');assert.equal(result.ok,true);assert.deepEqual(result.frames,[]);
  assert.equal(s.help,true);assert.equal(s.focus,null);assert.deepEqual(s.observed,[]);assert.equal(s.phase,'report');
  act(s,'guided-assess');assert.equal(s.history.filter(x=>x.action==='help').length,1);
});
test('incorrect choices provide local feedback without changing clinical progress',()=>{
  const fresh=createStoryRun(),initial=clinical(fresh);assert.equal(act(fresh,'decide','wait-line').ok,false);assert.deepEqual(clinical(fresh),initial);
  const s=assessed();for(const value of ['wait-line','watch']){const before=clinical(s);const result=act(s,'decide',value);assert.equal(result.ok,false);assert.deepEqual(result.frames,[]);assert.deepEqual(clinical(s),before);assert.ok(result.text.length>0);}
  const active=supported(),before=clinical(active);const result=act(active,'guided-assume');assert.equal(result.ok,false);assert.deepEqual(clinical(active),before);assert.match(result.text,/does not prove improvement/);assert.match(guidedView(active).feedback,/does not prove improvement/);
  act(active,'guided-recheck');const rechecked=clinical(active);assert.equal(act(active,'finish','resolved').ok,false);assert.deepEqual(clinical(active),rechecked);
});
test('bundled intent cannot skip assessment, the team plan, explicit verification or support before a recheck',()=>{
  const s=createStoryRun();assert.equal(act(s,'guided-recheck').ok,false);assert.deepEqual(s.reassessed,[]);assert.equal(s.patient.MAP,54);
  assert.equal(act(s,'respond','verify-start').ok,false);act(s,'guided-assess');assert.equal(act(s,'respond','verify-start').ok,false);
  assert.equal(s.support,false);assert.equal(s.verified,false);assert.equal(act(s,'guided-recheck').ok,false);
  act(s,'decide','support');assert.equal(s.support,false);assert.equal(act(s,'guided-recheck').ok,false);
  assert.equal(act(s,'respond','verify-start').ok,true);assert.deepEqual(s.patient,{MAP:54,HR:118,UO:18});
  const before=clinical(s);assert.equal(act(s,'guided-assess').ok,false);assert.deepEqual(clinical(s),before);
});
test('verification question keeps every case check visible and removes redundant review clicks',()=>{
  const s=assessed();act(s,'decide','support');const view=guidedView(s);assert.equal(view.question,'Before we start, what needs to match?');
  assert.equal(view.choices.length,1);assert.equal(view.choices[0].action,'respond');assert.equal(view.choices[0].value,'verify-start');
  const facts=view.facts.join(' ');for(const pattern of [/SIM-078/,/allergy/,/active Rx/,/16 mcg\/mL/,/D5W/,/systemic PIV/,/patent/,/Pump locked/])assert.match(facts,pattern);
  assert.equal(s.support,false);
});
test('guided recheck obtains patient and pressure together while presentation preserves their separate evidence',()=>{
  const s=supported(),choice=guidedView(s).choices.find(x=>x.action==='guided-recheck');
  assert.match(choice.label,/Reassess/);assert.match(choice.hint,/IV site/);assert.match(choice.hint,/BP\/HR/);const result=act(s,'guided-recheck');
  assert.equal(result.frames.length,2);assert.equal(s.phase,'handoff');assert.deepEqual(s.reassessed,['patient','pressure']);
  assert.deepEqual(result.frames[0].vitals,{MAP:54,HR:118,UO:18});assert.equal(result.frames[0].patientState,'more-responsive');
  assert.deepEqual(result.frames[1].vitals,{MAP:66,HR:106,UO:18});assert.equal(result.frames[1].vitalsLabel,'OBTAINED RECHECK');
  assert.match(result.frames[0].line,/no new IV-site pain\/swelling/);assert.match(result.frames[1].line,/Prior-hour urine remains 18/);
});
test('old saves with either recheck already obtained acquire only the missing check',()=>{
  for(const obtained of ['patient','pressure']){
    const old=supported();storyAction(old,'reassess',obtained);const s=restoreStoryRun(JSON.parse(JSON.stringify(old))),events=s.history.length;
    const result=act(s,'guided-recheck');assert.equal(result.frames.length,1);assert.equal(s.history.length,events+1);assert.equal(s.phase,'handoff');
    assert.equal(s.history.filter(x=>x.action==='reassess'&&x.value===obtained).length,1);assert.equal(s.patient.UO,18);assert.ok(restoreStoryRun(s));
  }
});
test('duplicate bundles and invalid restored dependencies cannot manufacture further work',()=>{
  const s=assessed(),events=s.history.length;assert.equal(act(s,'guided-assess').ok,false);assert.equal(s.history.length,events);
  const invalid=createStoryRun();invalid.phase='observe';invalid.focus='patient';invalid.support=true;
  const before=clinical(invalid);assert.equal(act(invalid,'guided-assess').ok,false);assert.deepEqual(clinical(invalid),before);
  const active=supported();act(active,'guided-recheck');const count=active.history.length;assert.equal(act(active,'guided-recheck').ok,false);assert.equal(active.history.length,count);
});
