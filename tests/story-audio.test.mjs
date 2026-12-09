import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createStoryAudio,STORY_NARRATION,STORY_AUDIO_FILES} from '../dist/story-audio.js';
import {createStoryRun} from '../dist/story-engine.js';
import {guidedView,guidedAction} from '../dist/story-guide.js';
const view=phase=>({phase,question:STORY_NARRATION[phase]});
function harness({reject=false}={}){
  const instances=[],statuses=[],timers=new Map();let next=0;
  class Audio extends EventTarget{
    constructor(){super();instances.push(this);this.currentTime=0;this.playCalls=0;this.paused=true;}
    setAttribute(){}removeAttribute(){}load(){}
    play(){this.playCalls++;this.paused=false;return reject?Promise.reject(new Error('NotAllowedError')):Promise.resolve();}
    pause(){this.paused=true;}
  }
  const runtime={Audio,setTimeout:fn=>{timers.set(++next,fn);return next;},clearTimeout:id=>timers.delete(id)};
  const controller=createStoryAudio({runtime,onStatus:s=>statuses.push(s)});
  return {controller,audio:instances[0],statuses,timers};
}
test('bundled narration matches each visible guided question and includes real MP3 bytes',()=>{
  const s=createStoryRun();
  const check=()=>assert.equal(guidedView(s).question,STORY_NARRATION[s.phase]);
  check();guidedAction(s,'guided-assess');check();guidedAction(s,'decide','support');check();guidedAction(s,'respond','verify-start');check();guidedAction(s,'guided-recheck');check();guidedAction(s,'finish','continue');check();
  assert.equal(STORY_AUDIO_FILES.length,7);
  for(const path of STORY_AUDIO_FILES){const data=readFileSync(new URL('../dist/'+path,import.meta.url));assert.ok(data.length>10000);assert.ok(data.subarray(0,3).toString()==='ID3'||data[0]===255);}
});
test('sound stays quiet until enabled and never narrates a montage with mismatched question',async()=>{
  const h=harness();assert.equal((await h.controller.play(view('report'))).reason,'muted');assert.equal(h.audio.playCalls,0);
  h.controller.setEnabled(true);assert.equal((await h.controller.play({...view('report'),presentation:true})).reason,'no-clip');assert.equal(h.audio.playCalls,0);
  h.controller.destroy();
});
test('first media play starts synchronously in the user action and resolves on ended',async()=>{
  const h=harness();h.controller.setEnabled(true);h.controller.unlock();const pending=h.controller.play(view('report'));
  assert.equal(h.audio.playCalls,1);assert.match(h.audio.src,/guide-report\.mp3$/);assert.ok(!h.statuses.includes('Narration playing'));
  h.audio.dispatchEvent(new Event('playing'));assert.equal(h.statuses.at(-1),'Narration playing');h.audio.dispatchEvent(new Event('ended'));
  assert.deepEqual(await pending,{ok:true,reason:'ended'});assert.equal(h.timers.size,0);h.controller.destroy();
});
test('blocked playback and missing audio fail visibly without rejecting the game action',async()=>{
  const h=harness({reject:true});h.controller.setEnabled(true);assert.equal((await h.controller.play(view('report'))).reason,'blocked');assert.equal(h.statuses.at(-1),'Tap sound to retry');assert.equal(h.timers.size,0);h.controller.destroy();
  const c=createStoryAudio({runtime:{setTimeout,clearTimeout}});c.setEnabled(true);assert.equal((await c.play(view('report'))).reason,'unavailable');c.destroy();
});
test('pause, mute, new prompt and destruction settle pending playback and cancel timeouts',async()=>{
  const h=harness();h.controller.setEnabled(true);const a=h.controller.play(view('report'));const b=h.controller.play(view('decision'));
  assert.equal((await a).reason,'cancelled');h.controller.stop();assert.equal((await b).reason,'cancelled');assert.equal(h.timers.size,0);
  const c=h.controller.play(view('report'));h.controller.setVolume(0);assert.equal((await c).reason,'cancelled');assert.equal(h.audio.volume,0);
  h.controller.setVolume(.5);assert.equal(h.audio.volume,.5);const d=h.controller.play(view('report'));h.controller.setEnabled(false);assert.equal((await d).reason,'cancelled');assert.equal(h.statuses.at(-1),'Sound off');
  h.controller.setEnabled(true);const e=h.controller.play(view('report'));h.controller.destroy();assert.equal((await e).reason,'cancelled');assert.equal(h.timers.size,0);
});
test('a stalled media request has a finite recovery path',async()=>{
  const h=harness();h.controller.setEnabled(true);const pending=h.controller.play(view('report'));[...h.timers.values()][0]();assert.equal((await pending).reason,'timeout');assert.equal(h.statuses.at(-1),'Tap sound to retry');h.controller.destroy();
});
test('Web Audio gain controls narrator volume without relying on iOS element volume',async()=>{
  const h=harness();h.controller.destroy();const statuses=[];let context,audio;
  class Audio extends EventTarget{constructor(){super();audio=this;}setAttribute(){}removeAttribute(){}load(){}pause(){}play(){return Promise.resolve();}}
  class Context{constructor(){context=this;this.state='suspended';this.destination={};}createGain(){this.gain={gain:{value:1},connect(){}};return this.gain;}createMediaElementSource(){return {connect(){}};}resume(){this.state='running';return Promise.resolve();}close(){return Promise.resolve();}}
  const c=createStoryAudio({runtime:{Audio,AudioContext:Context,setTimeout,clearTimeout},onStatus:x=>statuses.push(x)});
  c.setEnabled(true);await c.unlock();assert.equal(context.state,'running');c.setVolume(.25);assert.equal(context.gain.gain.value,.25);assert.equal(audio.volume,1);c.destroy();
});
