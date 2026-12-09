# SHIFT: ICU

Created by Rafael Gallardo, RN. The canonical project is
`https://github.com/rgallardomc-ui/SHIFT-ICU`, branch `main`.
Keep it separate from `rgallardomc-ui/Entropy-Game`, which is a visual reference.

## Development

- Plain HTML, CSS and ES modules in `dist/`; no install or build is required.
- Retrieve current `main` before editing. Preserve existing notes and browser progress.
- Run `npm test` and `node --check` for changed browser modules.
- The floor uses `shift-data.js`, `shift-engine.js`, `shift-map.js` and
  `shift-floor.js`; focused bedside cases keep their existing engine / save key.
  Preserve both save formats. Floor notes use a separate `shift-icu-floor-v3` key.
- GitHub Pages serves `dist/` through the manual `pages.yml` workflow. A successful
  code push does not itself update the playable game. Verify the deployment result.
- Repository public visibility and Pages deployment were authorized on October 20,
  2026. Preserve this visibility unless Rafael requests a change.
- Keep introductions short, objectives visible, text readable and touch targets large.
  Release movement on pointer cancellation, capture loss, blur and page hiding.

## Clinical content

- The current direction is a walkable shift with room assignments, supplies,
  computers and recurring care. Keep Delta CABG / Impella depth a priority while
  retaining the requested pod boundaries in `CURRICULUM.md`.
- Alpha is step-down / IMC, including stabilized ICU transfers. Bravo is medical
  ICU; Charlie is neuro; Delta is cardiac. Do not place an actively unstable ICU
  patient into Alpha as a routine assignment. Renewed deterioration triggers review.
- Floor CABG / EVD / SLED / neuro cases are first scripted pathways, not completed
  specialty curricula. ECMO and machine-specific SLED operation remain planned.
- Use current primary/manufacturer sources and record sections and review scope in
  `CLINICAL_REVIEW.md`. Source checking does not establish local protocol approval.
- The nurse-manager review is pending. Never represent this game as validated,
  endorsed by the hospital/manufacturer, or a competency assessment.
- Keep orders, medication rates, targets, laboratory schedules and nursing authority
  explicit and case-specific. Catheter correction and controller exchanges use the
  trained/credentialed team assigned in each case.
- Urgent assessment and escalation can occur in parallel; do not gate them behind a
  routine checklist. Require relevant evidence before cause-specific treatment.
- Separate perfusion, congestion, responsiveness and reassessment in fluid decisions.
  Separate albumin concentration, dose, volume and indication.
- No isolated CVP, waveform, glucose or pressor count is a complete diagnosis or an
  individual mortality prediction. Pump flow is not total cardiac output.
- Outcomes are scripted; initial assessment cards retain baseline findings. Do not
  invent immediate urine improvement or laboratory normalization after treatment.
- Free-text note checking is completeness only. Preserve that limitation and use
  fictional case details throughout.
- Train-of-four is a blockade observation, not proof of unconsciousness / analgesia.
  Do not assign an interpretable movement-based RASS during pharmacologic paralysis.
  The current NMBA case is readiness / documentation, not an administration protocol.
- Do not make CTA the universal response to GI bleeding. Use the selected case's
  resuscitation, airway, GI / endoscopic and diagnostic plan.
- The chart follows a generic Expanse-style workflow. It is not connected to an EHR,
  an authenticated hospital environment or a facility medication formulary.

## Arcade interaction layer

- The default UI is a guided, play-first shift. Keep one next objective prominent;
  use short clue cards and visible results. The detailed clinical chart is optional.
- Preserve `shift.arcade` and the existing version-3 save / notes. Pure arcade state
  lives in `dist/shift-arcade.js`; do not award repeat points or create inventory
  without a completed, appropriate task.
- Keep the U-shaped station central and supply / Pyxis behind it. Wall geometry,
  routes and line-of-sight interaction must agree with the drawing.
- The ultrasound IV is an abstract phantom, not a procedural credential. A-line
  preparation does not perform catheter insertion. Pharmacy pickup does not
  administer a drug or independently change purge / systemic anticoagulation.
- Three Celsius charges are fictional movement boosts. They never change clinical
  timers, patient physiology or medication authority. Humor targets unit logistics.

## Short-shift milestone / team integration

- The user superseded the CABG/controller-first prototype on October28: primary
  entry is the phone-first Pocket Bedside episode. Prioritize touch movement, one
  portrait viewport and tactile interventions. Keep old hospital/quick modes and
  their saves available separately; do not apply the rejected default to phones.
- Pure quick state / navigation geometry live in `quick-engine.js`; rendering in
  `quick-shift.js` / `.css`; standard gamepad / keyboard focus in `controller-input.js`.
  New progress uses `shift-icu-quick-v1`, independently of old save formats.
- One integrator owns app wiring, acceptance and publication. Parallel agents own
  disjoint files. Keep `docs/PROJECT_RECORD.md` current with implemented, tested
  and deployed distinctions. No claim of running work between turns without a job.
- Controller menus need visible focus, press-edge handling and focus recovery after
  rerender. Preserve native typing / Tab and old hub input outside the quick scope.
  Unknown remote mappings fail visibly; do not assume a TV remote is a gamepad.
- The quick shift uses explicit diagnostic coordination, not invented K/Mg results;
  ECG interpretation / treatment remain with the clinical team. A lower rate is
  not a resolved rhythm. Reassessment and pending-plan handoff gate completion.
- Do not pad playtime or add speed grades to meet the 3–5 minute target. Human fun,
  timing and Rafael’s actual controller acceptance require hands-on feedback.

## Phone-first pocket bedside / v0.6

- `pocket-engine.js` owns episode state; `pocket-game.js`/`.css` own the phone UI;
  `pocket-touch.js` owns floating drag movement and `pocket-world.js` compact routes.
  The separate save key is `shift-icu-pocket-v1`; preserve all earlier keys.
- Keep the whole play loop inside a portrait viewport. Mini-games replace the
  workspace; do not stack more page below or add D-pad/typing as primary controls.
  Support pointer capture, release/cancel/blur, safe areas and44px targets.
- Patient-first assessment includes airway/breathing, mental state, perfusion and
  pressure validation. Help is ungated. Verify the explicit norepinephrine Rx,
  premix, systemic IV, site and locked pump; no unprescribed titration game.
- Needed support never waits for A-line prep. Due recheck takes objective priority
  over equipment; preserve in-progress setup. Zeroing changes monitoring, not MAP.
- The trained team inserts. Postline waveform/site/distal checks and obtained
  reassessment precede completion. Preserve historical urine and pending care.
- Home-screen/PWA cache scope must remain within this repository; never delete
  another project’s cache. Keep local phone-check.html fixture ignored/unpublished.

## Cinematic bedside / v0.8 — December 9 direction

- Rafael superseded movement-first entry: the default and `#story` are now a one-screen decision encounter. No walking or controller navigation in this mode. Preserve `#pocket`, `#hospital`, `#rhythm` and earlier saves as separate experiences.
- `story-engine.js` owns authored state; `story-game.js` / `.css` own camera, room, dialogue and choices. Save key: `shift-icu-story-v1`.
- Show two to four clear options with automatic camera transitions; keep the patient and essential readings visible. No nested inspection menus or repeated Continue cards.
- Report, direct observations, verified prescribed support and actually obtained reassessments remain distinct. Camera movement and decorative breathing never measure findings or change physiology. HELP remains available immediately.
- Optional device narration accompanies persistent text; support pause, reduced motion, keyboard focus and at least 44px controls. Reading slowly must not cause deterioration.
- This first story reuses Evelyn's authored case. GI-bleed, neuro, oxygen/RSI escalation and longer shift branches need separate reviewed scenarios; do not infer universal treatment ladders from the reference video.

## Guided bedside / v0.8.1 — Rafael's phone feedback

- Rafael found v0.8's inspection menus too click-heavy and device narration silent. Keep one preceptor question at a time, five meaningful decisions, and automatic presentation of the explicitly selected assessment/recheck bundles.
- `story-guide.js` wraps the unchanged story engine/save format. Montage snapshots are already-obtained findings; timers, skip, sound and camera controls never perform clinical actions. Pause/cancellation retain all acquired work.
- Bundled MP3 narration replaces device-only speech. Unlock sound through the start gesture, handle playback failure visibly, retain a quiet option and volume control. Do not equate desktop media progression with audible output on Rafael's iPhone.

## Situation-only entry / v0.8.2

- Rafael explicitly rejected arrows and walking again. All historical entry hashes now open the guided case. Remove old-mode links from story pause/completion; preserve legacy source and saves as archived material, without exposing movement in the active product.
- Choices are spoken answers to one preceptor question, with no navigation arrow icons. Use the scene to present consequences automatically; do not add station selection or exploration back.

## Preceptor app / v0.9 prototype

- Rafael approved a native Expo prototype: first-year learning with a supportive preceptor, chat replies, animated visual explanations and intercepted mistakes. Mobile source lives in `mobile/`; preserve deployed `dist/` and all previous saves.
- Start with one original Quick Tip. No walking, recreated social-media UI, copied narration, unreviewed year-long curriculum or implied HCA affiliation.
- Wrong answers remain proposed choices: explain why and allow a local retry before any unsafe action. Prototype state tracks learning only.
- Root owns integration; clinical/source, engine and QA agents have disjoint ownership. Run root tests plus Expo web/iOS bundle exports; viewport tests do not prove native iPhone behavior or sound.
- Saved Expo preview publication is pending explicit approval after automatic review blocked sending source to Expo Snack. Do not retry or bypass that restriction without approval.
