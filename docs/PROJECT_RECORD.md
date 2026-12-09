# SHIFT: ICU — phone-first pocket bedside

By Rafael Gallardo, RN. Updated December 9, 2026.

## Current development — preceptor app / v0.9 prototype

**Approved direction:** a first-year learner accompanies a supportive preceptor. Quick Tips use chat, original animated diagrams, short decisions and explanations. Mistakes are intercepted before any unsafe act. The supplied video informed pacing/visual vocabulary, not copied narration or artwork. This is an original fictional learning product, not an HCA-branded or approved app.

**Implemented:** Expo SDK58 / React Native source in `mobile/`; one three-decision urine-output report lesson with Maya. Learner replies become messages; correct responses transition to explanations and automatically progress after reading time. Wrong answers explain and allow retry without care enactment. Ask Maya, pause, replay, reduced motion, sources, independent saved progress and optional device speech are included. The deployed v0.8.2 `dist/` tree and existing keys remain unchanged.

**Tests:** 183/183 root checks (10 new progression/restore tests) pass. Expo web export and native iOS Hermes bundle export pass. Independent browser QA verified initial 390×844 layout, compact 320×568 bounds/targets, local wrong-answer retry into explanation, pause/settings and reduced-motion toggle. It found coaching above the compact scroll position; root fixed scroll reset, hid decoration on retry and retained case context, then both web/iOS exports passed again. Final visual retest, full UI completion/resume and timer-return tests remain pending: browser URL policy blocked the local preview after a rebuild removed its temporary fixture; restoring it did not clear the browser block. No alternate-route bypass attempted. Pure progression/restore tests pass. Native iPhone loading/audibility, actual comfort/enjoyment and educator approval remain unverified. Device speech on iPhone needs Silent Mode off; all text is retained.

**Owners:** root—UI, integration, preview and source preservation; engine agent—pure state/tests (complete); clinical agent—lesson/primary-source review (complete); QA agent—independent viewport playtest (partial due to browser policy block). See [clinical review](team/quick-tip-clinical.md) and [playtest](team/quick-tip-playtest.md).

**Published Expo preview — December 9, 2026:** Rafael explicitly approved source publication after the initial automatic-review block. Saved anonymously through the official Snack SDK: https://snack.expo.dev/R8sCyadxNvfbWEmfU1iws . SDK58 dependencies resolved. This is a public prototype preview, not an App Store release or a Pages deployment. Source remains on `preceptor-app-v0.9`; deployed v0.8.2 is unchanged.

**Hosted verification:** root completed all three decisions in the saved Snack web preview, including wrong-answer interception/retry, correct-answer animated explanations, pause/resume, automatic completion and replay to question 1. The compact retry now retains case context. Snack reported no errors and five warnings; warnings were not individually investigated. This closes the prior full-flow browser gap, but does not establish physical iPhone loading, audibility, comfort or clinical validation. Run on device exposes an Expo Go QR/link; iOS uses the system Camera rather than an in-app QR scanner.

**Next milestone:** get this one lesson into Rafael’s Expo Go and evaluate the conversation/visual format before building more topics or a year-long curriculum.

## Prior deployed iteration — situation-only entry / v0.8.2

**User direction:** no arrows, walking or station navigation. Walk through quick case questions together, guided by the situation.

**Implemented:** every entry hash now opens the guided case, including historical Pocket/hospital/rhythm bookmarks. No initial hub render, story-to-walking links, choice-arrow icons or triangular Listen icon. Answers use spoken phrasing and A/B/C labels. One question remains visible; acquired findings are presented through automatic close-ups. Clinical engine, bundled voice, HELP, pause/retry and all saves are preserved. Historical source remains archived.

**Tested:** 173/173 automated checks pass. Independent QA passed all historical/default entry routes, full 320×568 completion/replay, pause controls, no overflow, 44px targets and no walking/arrow UI. Changed-module syntax checks pass. See [playtest](team/situation-only-playtest.md). All 47 tracked deployed files match game commit byte-for-byte. Root owns integration/publication; QA agent owns independent route/flow review. No new clinical recommendations or scenarios. Entropy Quest untouched.

**Deployed and verified:** [Play v0.8.2](https://rgallardomc-ui.github.io/SHIFT-ICU/?v=0.8.2#story), [PR #8](https://github.com/rgallardomc-ui/SHIFT-ICU/pull/8), game commit `b37ecc3947db01f07260877a713aa5b9a2ac4ffc`. [Pages run 48243804644](https://github.com/rgallardomc-ui/SHIFT-ICU/actions/runs/48243804644) succeeded in 43s. Tested/uploaded/merged tree `7741d85578fed1915f86a351e0e77ef65f61b5f1`. Live old `#pocket` link opened the guided case; prior completion restored, replay displayed the first question with A/B answers and no arrows. All 47 deployed files match. QA assignment complete. Physical-phone audibility/comfort and enjoyment remain unverified; next acceptance is Rafael’s guided-flow pass before expanding cases.

## Prior iteration — guided bedside / v0.8.1

**User feedback:** v0.8 felt unsmooth and required too many inspection clicks; device voice was inaudible on Rafael's phone. This iteration replaces navigation choices with short preceptor questions and five meaningful decisions. Explicit assessment/recheck choices obtain the named checks; automatic close-up montages present those findings. HELP, local retry, medication checks, historical urine, earlier modes and saves remain intact.

**Implemented and deployed:** `story-guide.js` wraps the unchanged engine/save. UI includes Start with voice + sound / Play quietly, narrated questions, subtle UI cues, a volume slider, pause/resume and presentation skip. Narration is bundled generated MP3 audio rather than dependent on device speech synthesis. Seven generated question clips are bundled (about 423 KB total); no external speech service is required during play.

**Tested:** 173/173 checks and all 24 browser-module syntax checks pass. Independent QA completed the five-choice compact encounter and resumed/finished the larger viewport, with no page overflow and 44px controls. Montage auto-advance, HELP/pause/reload interruption, local retries, skip, replay and old Pocket progress were checked. Media playback reached readyState 4, advanced currentTime and ended; mute, replay and volume controls were exercised. MP3 decoding/non-silence checks passed. This does not prove audible output on a physical iPhone. See [playtest](team/guided-story-playtest.md) and [clinical review](team/guided-story-clinical.md).

**Owners:** root integrates UI, sound controls, cache and release; engine agent owns guide/tests; audio agent owns player/assets/tests; clinical agent reviews abstraction/sequence; QA agent tests independently. All four agent assignments are complete. No new patient scenarios or treatment recommendations are added. Entropy Quest remains untouched.

**Deployed and verified:** [Play v0.8.1](https://rgallardomc-ui.github.io/SHIFT-ICU/?v=0.8.1#story), merged through [PR #7](https://github.com/rgallardomc-ui/SHIFT-ICU/pull/7), game commit `1c7c15f8aa0deaaf917a5701ddd8ab6d1bcda33d`. [Pages run 48242276888](https://github.com/rgallardomc-ui/SHIFT-ICU/actions/runs/48242276888) succeeded. Tested/uploaded/merged tree: `5eeda05c37c606d7957e0e9b53b9cfacce6117b2`. All 47 tracked deployed files match the fixed game commit byte-for-byte, including the seven MP3s. Live browser completed the five care choices with automatic assessment/recheck montages; the report voice clip reached readyState4, played and advanced to its3.44-second duration. Prior v0.8 completion restored successfully before replay.

**Remaining acceptance:** actual iPhone audibility, speaker volume, finger comfort and enjoyment require Rafael's pass. Browser playback evidence is not proof of what his phone speakers produce. This remains an authored teaching game, not clinically validated.

## Prior iteration — cinematic bedside / v0.8.0

**Implemented, merged and deployed:** first complete decision encounter through [PR #6](https://github.com/rgallardomc-ui/SHIFT-ICU/pull/6), game/merge commit `44657535ad430caedaf87b5dd728cc232bd5f79b`, based on fresh main `4288d0f306330b368d3405c9642f6e11841f14c8`. Default / `#story` entry uses original animated bedside art, clear choices, camera close-ups, dialogue and optional device narration. Report focus and assessment order are selectable; local corrective responses retain progress. No locomotion, hidden nested inspection panels, idle-time physiology or speed score.

**Scope:** Evelyn's existing suspected-sepsis case, report through ongoing-care handoff. Explicit prescription/access facts remain visible before the bundled verification/start action. Patient and pressure rechecks are separately obtained; prior-hour urine remains unchanged. The room animation is illustrative. The first slice does not add GI-bleed/neuro/RSI cases or a multi-patient shift. Existing physical A-line and historical modes/saves remain separate.

**Tested:** 155/155 automated checks (142 prior + 13 story); all browser modules pass syntax checks. Clinical/source reviewer found no remaining content/state-sequence blocker; [review](team/story-clinical.md). Independent browser QA completed the encounter at 390×844 and 320×568, including incorrect-choice retries, separately obtained rechecks, pause/reload, finish/replay and legacy mode/save smoke. Both viewport client/scroll dimensions match; tested controls are at least 44px. Final SVG icon/pause/action checks passed; [playtest report](team/story-playtest.md).

**Deployed and verified:** [Play v0.8.0](https://rgallardomc-ui.github.io/SHIFT-ICU/?v=0.8.0#story). [Pages run 48239477368](https://github.com/rgallardomc-ui/SHIFT-ICU/actions/runs/48239477368) succeeded. Tested local, uploaded branch and merged source trees match exactly (`c5778ed06d27340a295f0163b15d605e08d76c9a`). All 37 tracked deployed game files matched the fixed game commit byte-for-byte. The local viewport fixture was excluded. Connector write access remained unavailable; Rafael completed browser sign-in, and the authorized GitHub UI published the exact tested tree.

**Live smoke:** completed the deployed encounter from report through HELP, all four direct assessments, escalation, visible prescription/access checks, explicit support start, both separately obtained rechecks and ongoing-care handoff. Support initially retained MAP54/HR118; obtained pressure changed to66/106, prior-hour urine remained18mL and ART stayed unavailable. This supplements the independent phone-size/retry/save/replay tests on identical assets.

**Owners:** root—original scene art, UI/camera/narration, app/cache integration and release; engine subagent—pure story state/tests; clinical subagent—source/implementation review; QA subagent—independent browser playtest. All three agent assignments are complete; no background agent work remains.

**Next acceptance:** Rafael's phone pass for clarity, camera feel and narration. Then deepen one encounter's meaningful branches before expanding patient types. Physical-device Safari/PWA/offline and voice quality remain unverified; source checks are not clinical validation. Entropy Quest is untouched.

## Prior iteration — physical A-line / v0.7.0

**Implemented and merged:** v0.7.0 through [PR #5](https://github.com/rgallardomc-ui/SHIFT-ICU/pull/5), merge/game commit `a36e40a507952081c48e885e046c78ce46b08cca`, based on freshly retrieved main `5181f92a5b6f1cdb700f58db11ebd357b30bc9fe`. Existing GitHub Pages remains the only hosting target. No Entropy Quest source, data or cache was accessed or changed.

**Tested:** 142/142 Node checks and changed-browser-module syntax passed. Independent QA completed the 390×844 episode and replay, native fitting/trace/hold/bulb/level/dial gestures, saved progress and pause/resume. At 320×568 it tested all new setup phases through the stopcock, obtained recheck from monitor zoom with setup retention, and legacy hub/rhythm/pocket return. Both viewport client/scroll sizes match; tested targets are at least 44px. The integrator enlarged port labels to 11px and rechecked both viewport sizes after QA. See the detailed report for limits.

**Deployed and verified:** [v0.7.0 phone entry](https://rgallardomc-ui.github.io/SHIFT-ICU/?v=0.7.0#pocket). [Pages run 40779362091](https://github.com/rgallardomc-ui/SHIFT-ICU/actions/runs/40779362091) prepared and deployed successfully, including 142 passing checks and all browser-script syntax checks. The tested local, uploaded branch and merged trees were identical (`4fca869590afb04d7b427b889f613a21777de25f`). All 34 tracked deployed game files matched the fixed game commit byte-for-byte. The local phone fixture was excluded.

**Live smoke:** ordinary UI actions completed help, all initial bedside checks, prescription/premix/systemic-IV/locked-pump checks, support start, all four equipment fits and fluid-route tracing. The preline monitor showed ART unavailable and preserved setup on return. The due bedside recheck took primary-action priority; obtaining all four new findings changed the displayed last check from MAP 54/HR 118 to MAP 66/HR 106, retained prior-hour urine 18 mL, and preserved preparation at the off-patient priming phase. Vent-first gravity priming opened correctly; [live screenshot](team/physical-aline-live.jpg). This live smoke supplements the independent full episode on identical assets; it is not another complete live playthrough.

### What changed
- The six matching-word docks are replaced by physical bag/sleeve/wrap, round fluid connector and keyed monitor cable pieces in one patient-left, pole-right workspace. Native drag and accessible tap alternatives share the same gated actions.
- Trace to waste; hold/release for vent-first then tubing de-airing; fit nonvented caps; squeeze three times to this kit’s target; drag the transducer to the supplied right-atrial reference; turn a labeled OFF handle to isolate the patient for zero and then restore closed/capped monitoring.
- Miniature monitor and zoom view distinguish unavailable ART setup, atmospheric reference and schematic arterial signal. A single systolic-peak interaction accompanies the postline waveform check. No arterial numbers or pressure improvement are inferred from equipment.
- HELP, the assessment view, ongoing prescribed support, due recheck priority, old modes and save keys remain. Version-1 pocket saves migrate physical setup fields without deleting accepted progress. Added tests cover preparation/routing gates, partial flow, migration, honest observations and completion.

### Actual team and ownership
Root owns design, equipment rendering/input, app/cache wiring, integration and publishing. Engine subagent owns `pocket-engine.js` and tests. Clinical subagent checked primary IFU/source material and actual implementation in [review](team/physical-aline-clinical.md). Independent QA owns [playtest report](team/physical-aline-playtest.md). These were real coordinated agents with disjoint file ownership. All three review/build assignments are complete; no background agent work remains running.

### Scope and next milestone
Keep the approved compact phone design. Clinical/source review is not facility, manufacturer or educator approval; finger comfort, human timing/enjoyment and actual Safari/PWA/offline behavior still need Rafael’s phone pass. After this loop earns approval, test changed bed/reference height and authored replay variations, then patient/access-site updates and coherent emergency access. IV practice, provider cannulation, neuro/EVD, new shock cases, pharmacy/calls, music and expanded hospital systems remain later roadmap items. No consent/documentation subsystem was added.

## Prior verified baseline and historical evidence

### Goal / definition of done
A real phone-shaped game: one portrait screen, touch-drag movement instead of a D-pad, nearby patient/pump/tray, and tactile nursing interventions rather than long Continue cards. First episode: an older deteriorating patient with prescribed hemodynamic support and ordered A-line monitoring. Start, pause, reassess, finish and replay with no typing or page scrolling. Home-screen app shell; preserve old modes/saves. Entropy Quest is excluded.

### Verified version
**Deployed and verified:** v0.6.0, game commit `6a1497eb4cd3cec4919b79e73b0470358d14ed11`, merged through [PR4](https://github.com/rgallardomc-ui/SHIFT-ICU/pull/4). [Pages run40646122747](https://github.com/rgallardomc-ui/SHIFT-ICU/actions/runs/40646122747) prepared and deployed successfully. All33 tracked game assets match that fixed commit byte-for-byte. [Phone entry](https://rgallardomc-ui.github.io/SHIFT-ICU/?v=0.6.0#pocket) opens the new episode.

**Historical baseline:** v0.5.0 game `a8fbdeb`, record-only main `cac6b32`. The user rejected its spread-out desktop/controller-first experience as not fun. Passing its functional tests did not establish enjoyment or phone suitability.

**Implemented and tested:** v0.6.0 on `phone-pocket-v0.6`, merged into `main`; the uploaded, tested and merged trees match. Canonical repo: https://github.com/rgallardomc-ui/SHIFT-ICU . Hosting remains the existing GitHub Pages; no new Site or project is substituted.

### Three design decisions
1. **Phone is primary:** full-height portrait app, safe-area padding, one compact bay; drag anywhere anchors a floating joystick and release stops. Tap stations is an alternative. No D-pad in this mode.
2. **Interventions are the game:** touch mental/airway-breathing/perfusion/pressure hotspots; match the norepinephrine bag; trace bag→pump→systemic IV; drag six setup pieces, prime off patient, clear bubbles, pressurize, slide to reference and zero. Trained-team insertion is represented, not taught as independent cannulation.
3. **Keep returning through mastery:** repeat a short bedside episode with rearranged physical pieces/labels/tubing and level calibration. Same medical orders; no dose race, absence penalties, streak grinding or padding the clock. Progress changes the scene and next action.

### Teams / owners / acceptance
| Responsibility | Owner / output | Acceptance / status |
| --- | --- | --- |
| Clinical research/review | Clinical subagent; [report](team/pocket-clinical.md) | Current SCCM/DailyMed/TruWave sources; actual engine/UI reviewed; no blocking unsafe assertion; not educator approval |
| Gameplay/phone UX + independent QA | UX subagent; [design](team/pocket-ux.md), [playtest](team/pocket-playtest.md) |Complete390×844 episode/replay and native gestures passed;320×568 readability/target fixes retested; legacy mode entry/return passed |
| Pure episode engine | Engine subagent; `pocket-engine.js` / test |14focusedchecks pass; support independent of A-line, recheck independent of setup, honest ongoing-care ending |
| Phone gesture adapter | Input subagent; [contract](team/pocket-touch.md) |7checks pass; floating drag, neutral release, multitouch isolation and cancellation |
| Design, UI, PWA, integration/publishing | Root only | Compact art/scene, touch games, app shell, old-mode integration;134totalchecks pass; material viewport issues fixed; merged, deployed and live assets verified |

### Clinical decisions
Fictional Evelyn Reed,78, suspected septic shock; infection/initial-fluid care already underway. Explicit case order: norepinephrine16mcg/mL (4mg/250mL D5W), appropriate prescribed upper-limb systemic IV, pump dose locked to active prescription, individualized MAP target65. Needed support does not wait for the A-line. The line is ordered here for inconsistent cuff monitoring during support, not as a universal Levo rule.

Support prompts an explicit delayed recheck, prioritized over unfinished equipment work; prepared pieces persist. Obtained scripted follow-up is MAP66/HR106, not automatic recovery. Urine remains18mL from the previous hour. Zeroing unlocks monitoring and does not raise MAP. Trained team inserts; nurse checks waveform, dressing/site and distal circulation. Handoff retains treatment and reassessment.

### Test evidence
-134/134 Node checks pass:107 existing +14episode +7touch +3compact routes +3app-shell/scope checks. Browser modules pass syntax checks.
- Independent QA completed the390×844 episode, honest ongoing-care handoff, replay, pause/resume and restart. Native pointer movement/release, wrong/correct bag docking, continuous IV trace, component drop and transducer alignment passed; taps were used for the other care actions. The scheduled recheck preserved setup progress.
-390×844 and320×568 document dimensions equal their viewports, with no page scroll. Compact critical bag/parts labels were enlarged to11px (concentration13px). Final compact drop zones measure45.58–45.59px, part buttons46.09px, with7px scene clearance; native bag/component drags retested. Revised390px scenes retain10px clearance and52px main action. See the independent report for what was and was not played.
- Legacy hub→earlier rhythm demo→hub→Pressure Drop entry/return passed. Existing107 regression checks remain green; no complete new browser rerun of every legacy specialty case is claimed.
- Published-game smoke: initial four checks, native bag docking, tap line trace, locked pump/support, native A-line component placement, due recheck and preserved setup all passed at390×844. This supplements the independent full episode on the identical source.
- Home-screen manifest, icon files, offline-shell file references and cache scope are checked. Cache cleanup/interception is restricted to SHIFT: ICU; other projects are not touched. Actual Safari installation/offline launch still requires a physical phone check.

### Blockers / limits
No source-access blocker. GitHub connector writes previously403; the authorized signed-in GitHub UI remains the publishing fallback. Physical iPhone finger comfort/latency, actual installation and enjoyment are not established by browser viewport tests. Clinical review is source-informed, not facility/educator approval.

### Next playable milestone
The phone-first Pressure Drop candidate is playable at the existing URL. Rafael’s next hands-on pass: open on his phone, drag to the patient, complete the intervention loop, try pause/replay, and judge finger comfort, clarity and enjoyment. Verify Home Screen installation/offline launch on that actual device. Use that experience before more cases or systems. Earlier v0.5 reports remain in `docs/team/` as history, not proof the revised game is fun.
