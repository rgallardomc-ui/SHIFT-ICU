// Bundled, synthetic narrator prompts. No browser speech service is required.
// UI sounds are interaction cues, never patient monitor signals or physiology.
export const STORY_NARRATION=Object.freeze({
  report:'Evelyn is harder to wake. What do we do first?',
  observe:'We have some findings. What should we check next?',
  decision:'Repeat MAP 54, drowsy, cool hands. What matters most now?',
  response:'Before we start, what needs to match?',
  reassess:'Support is running. How do we know how she is doing?',
  handoff:'MAP 66. Can we call this resolved?',
  complete:'What continues after handoff?'
});
export const STORY_AUDIO_FILES=Object.freeze(Object.keys(STORY_NARRATION).map(phase=>`audio/guide-${phase}.mp3`));

export function createStoryAudio({onStatus=()=>{},volume=.8,runtime=globalThis}={}){
  let enabled=false,destroyed=false,active=null,context=null,gain=null,mediaSource=null;
  const timers={set:runtime.setTimeout.bind(runtime),clear:runtime.clearTimeout.bind(runtime)};
  const audio=typeof runtime.Audio==='function'?new runtime.Audio():null;
  const nodes=new Set();
  const level=v=>Number.isFinite(Number(v))?Math.max(0,Math.min(1,Number(v))):.8;
  let loudness=level(volume);
  if(audio){audio.preload='auto';audio.setAttribute('playsinline','');audio.setAttribute('data-story-narrator','');audio.setAttribute('aria-hidden','true');audio.hidden=true;audio.volume=loudness;runtime.document?.body?.append(audio);}
  const status=text=>{if(!destroyed)onStatus(text);};
  function setupContext(){
    if(context||destroyed)return;
    const Context=runtime.AudioContext||runtime.webkitAudioContext;
    if(typeof Context!=='function')return;
    try{
      context=new Context();gain=context.createGain();gain.gain.value=loudness;gain.connect(context.destination);
      if(audio){mediaSource=context.createMediaElementSource(audio);mediaSource.connect(gain);audio.volume=1;}
    }catch{
      // Native HTML audio remains a supported fallback when Web Audio is absent.
      try{context?.close()?.catch?.(()=>{});}catch{}
      context=null;gain=null;mediaSource=null;if(audio)audio.volume=loudness;
    }
  }
  function stop(){
    if(active)active.finish({ok:false,reason:'cancelled'});
    if(audio){audio.pause();try{audio.currentTime=0;}catch{}}
    for(const oscillator of nodes){try{oscillator.stop();}catch{}}
    nodes.clear();
    status(enabled?'Sound ready':'Sound off');
  }
  function unlock(){
    if(destroyed||!enabled)return Promise.resolve(false);
    setupContext();
    // This call must be made inside the user's sound/start click; do not await it
    // before play(view). Both browser audio permissions start in that gesture.
    if(context&&context.state!=='running'){
      try{return Promise.resolve(context.resume()).then(()=>true,()=>{status('Tap sound to retry');return false;});}
      catch{status('Tap sound to retry');return Promise.resolve(false);}
    }
    return Promise.resolve(Boolean(audio));
  }
  function play(view){
    stop();
    if(destroyed||!enabled||loudness===0)return Promise.resolve({ok:false,reason:'muted'});
    const transcript=STORY_NARRATION[view?.phase];
    // Never narrate a phase question over a different finding or retry message.
    if(view?.presentation||!transcript||view.question!==transcript)return Promise.resolve({ok:false,reason:'no-clip'});
    if(!audio){status('Audio unavailable — text stays on screen');return Promise.resolve({ok:false,reason:'unavailable'});}
    setupContext();
    if(context?.state==='suspended')try{context.resume().catch(()=>{});}catch{}
    return new Promise(resolve=>{
      let settled=false,timer;
      const finish=result=>{
        if(settled)return;settled=true;
        timers.clear(timer);audio.removeEventListener('ended',ended);audio.removeEventListener('error',failed);audio.removeEventListener('playing',playing);
        if(active?.finish===finish)active=null;
        if(result.reason!=='cancelled'){
          if(!result.ok)audio.pause();
          status(result.ok?'Sound ready':'Tap sound to retry');
        }
        resolve(result);
      };
      const ended=()=>finish({ok:true,reason:'ended'});
      const failed=()=>finish({ok:false,reason:'media-error'});
      const playing=()=>status('Narration playing');
      active={finish};audio.addEventListener('ended',ended);audio.addEventListener('error',failed);audio.addEventListener('playing',playing);
      audio.src=new URL(`./audio/guide-${view.phase}.mp3`,import.meta.url).href;
      timer=timers.set(()=>finish({ok:false,reason:'timeout'}),20000);
      status('Loading narration…');
      try{const promise=audio.play();Promise.resolve(promise).catch(()=>finish({ok:false,reason:'blocked'}));}
      catch{finish({ok:false,reason:'blocked'});}
    });
  }
  function cue(kind='choice'){
    if(destroyed||!enabled||loudness===0)return;
    setupContext();if(!context||context.state!=='running'||!gain)return;
    try{
      const oscillator=context.createOscillator(),envelope=context.createGain(),now=context.currentTime;
      oscillator.type='sine';oscillator.frequency.setValueAtTime(kind==='retry'?220:kind==='success'?620:440,now);
      oscillator.frequency.exponentialRampToValueAtTime(kind==='retry'?180:kind==='success'?820:580,now+.09);
      envelope.gain.setValueAtTime(0,now);envelope.gain.linearRampToValueAtTime(.07,now+.012);envelope.gain.exponentialRampToValueAtTime(.001,now+.15);
      oscillator.connect(envelope);envelope.connect(gain);nodes.add(oscillator);
      oscillator.onended=()=>{nodes.delete(oscillator);oscillator.disconnect();envelope.disconnect();};oscillator.start(now);oscillator.stop(now+.16);
    }catch{/* A missing cue never prevents the decision. */}
  }
  function setVolume(value){loudness=level(value);if(gain)gain.gain.value=loudness;if(audio)audio.volume=mediaSource?1:loudness;if(loudness===0)stop();}
  function setEnabled(value){enabled=Boolean(value);if(!enabled)stop();else status('Sound ready');}
  function destroy(){if(destroyed)return;stop();destroyed=true;enabled=false;if(audio){audio.removeAttribute('src');audio.load();audio.remove?.();}try{context?.close()?.catch?.(()=>{});}catch{}}
  return {unlock,play,stop,setVolume,setEnabled,cue,destroy};
}
