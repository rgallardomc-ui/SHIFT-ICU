# Cinematic bedside v0.8 — independent playtest

Reviewer: coordinated QA agent (`/root/qa`), separate from integration and engine owners. Date: December 9, 2026. This report describes the local candidate, not a deployed release.

## Method and result

Used the managed preview at `http://127.0.0.1:4173/` in the real cloud Chrome browser. A temporary, ignored iframe fixture supplied exact CSS viewports of 390×844 and 320×568. Actions used rendered buttons and native browser input; no game-state or storage injection. Source review supplemented the browser pass. The fixture was removed after testing. The actual default preview remained open for review.

The story was completed from report through ongoing-care handoff at both sizes. Replay, pause/resume, reload, independent earlier-mode progress, and local retry worked. No blocking defect remained in the tested paths.

## Verified browser behavior

- HELP worked before selecting an opening focus or obtaining any finding. It brought in the team without inventing treatment or a new pressure. It remained available during the encounter, including decision and response screens.
- All three report focuses produced different dialogue/camera focus. Four direct observations remained obtainable in different orders. The decision screen retained concise mental-state, perfusion and pressure evidence.
- Both incorrect priority choices explained the problem and allowed immediate retry without advancing support. The incorrect “shock resolved” handoff likewise stayed local and required the ongoing-care choice.
- All four case safety lines were visibly present above “Verify checks + start prescription” at both sizes: patient/allergy/active order; norepinephrine 16 mcg/mL (4 mg/250 mL D5W); prescribed systemic PIV/site; locked pump and case MAP goal. Reviewing those checks did not start support.
- Starting support changed its status to ON but retained MAP54/HR118. The explicit pressure recheck changed the displayed obtained findings to MAP66/HR106. Prior-hour urine remained18mL. Testing the two reassessments in opposite orders confirmed their separation: patient reassessment changed responsiveness/eyes; pressure reassessment changed BP/HR. The arterial channel remained marked not connected.
- Completed the episode with an ongoing-care handoff. Reload retained completion. Replay returned to the initial reported findings, support OFF and fresh observation choices.
- Paused after two of four observations, reloaded, and retained those two findings and prior HELP. Pause/resume also worked after the final icon change. Reduced-motion setting survived leaving and reopening the story. VOICE toggled ON/OFF in the UI; audio output and voice quality were not assessed.
- Camera views for patient, breathing, pressure, team and support kept the patient visible. The story had no walking or movement control. At the most crowded 320×568 decision feedback, the room was small (100.25px high), but the patient remained visible and the separate vitals row stayed readable.

## Phone geometry

Both iframe documents measured `clientWidth/Height == scrollWidth/Height`:390×844 and320×568. Opening, observation, decision/retry, response and reassessment screens were examined. The final compact response recheck also measured320×568 with no page overflow. Footer controls remained within the viewport.

Measured visible story controls were at least44px in both dimensions. Typical compact choice buttons were292×44.69px; the longer verification choice was292×56.38px. Pause, narration, HELP and voice controls were44px high. Four response fact rows fit in a58px block at320px wide without internal overflow. The final compact screenshot shows the exact inspected layout.

This was CSS viewport testing in desktop Chrome, not physical touchscreen, Safari, or mobile-browser chrome testing.

## Earlier modes and saves

Opened the existing hands-on Pocket episode from story pause, reached patient assessment, and saved one of four findings. Left through Other modes, opened the earlier rhythm introduction, returned to the hospital hub and reopened the story. Story decision progress survived. Reopening Pocket retained its independent1/4 assessment progress. The old hospital/pod navigation and rhythm entry remained available.

This was an integration smoke, not a repeat full playthrough of every historical case. Automated legacy-save and engine tests provided additional regression coverage; this report does not claim arbitrary historical browser saves were manually imported.

## Findings resolved during review

Before the full pass, QA/source review identified missing rendered response facts and duplicated dialogue/feedback. Integration corrected both. Handoff/validated/obtained display labels and patient-eye timing were also corrected and verified in the browser. Three short decision evidence lines were added and the longest compact rejection text was retested. Final pause/choice glyphs were replaced with SVG icons; the final screenshots confirm visible icons, and pause/resume plus the decision action were retested afterward.

## Automated verification and evidence

Independent `npm test`:155 passed,0 failed. Independent `node --check` passed for `story-engine.js`, `story-game.js`, `app.js`, and `phone-sw.js`. Integration separately reran final checks.

- [390×844 decision / HELP scene](story-390.jpg)
- [320×568 prescription response](story-320.jpg)

The JPEGs are the same bytes captured and visually inspected in the browser, after the final SVG change. No game art was generated or altered for these images.

## Limits

Not verified: physical-phone comfort, human enjoyment or duration, Safari/PWA/offline installation, actual device speech output, controller compatibility, or clinical competency. Clinical source review is separate and does not establish facility/educator/manufacturer approval. This browser pass is evidence of a finishable local implementation; GitHub publication and live Pages verification remain integration tasks.
