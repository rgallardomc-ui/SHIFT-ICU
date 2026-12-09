# Guided bedside v0.8.1 — independent playtest

Reviewer: coordinated QA agent (`/root/qa`), separate from UI, guide-engine and audio owners. December 9, 2026. Local candidate, not a deployment claim.

## Result and scope

Passed the targeted browser acceptance with no remaining blocker. Played a fresh encounter from report to handoff at320×568, and resumed an actual v0.8 response save through completion at390×844. Replayed, tested the fresh sound-start gesture, automatic montages, pause/reload, HELP interruption, skip, mute, volume and earlier-mode return.

The successful clinical path now needs five choices: bundled help/assessment, priority, prescription verification/start, bundled follow-up, and ongoing-care handoff. A fresh page also requires one initial sound-or-quiet gesture (six total required taps). Replays do not repeat that sound gate. Correct paths did not require individual observation taps or Continue cards.

Used the real cloud Chrome browser at the managed preview `http://127.0.0.1:4173/`. Exact CSS phone sizes came from a temporary ignored iframe fixture. Actions used visible UI; measurements were read-only DOM/media properties. No state/storage injection. The fixture was removed, and the actual preview was left on its sound-start screen for review.

## Guided sequence and safeguards

- Initial assessment automatically presented findings and reached the priority question after one selected bundle. Muting during that montage preserved its current frame and normal automatic progression.
- The follow-up montage automatically returned to the handoff question without another choice. Presentation showed patient/access findings and pressure findings as distinct snapshots. Support alone retainedMAP54/HR118; selected follow-up obtained66/106, while prior-hour urine remained18mL and arterial monitoring stayed unavailable.
- Paused during the first follow-up frame, then reloaded. The saved obtained checks survived and resumed at handoff; sound remained off until a new gesture. No presentation timer performed new clinical work after reload.
- HELP was available on the welcome overlay before starting, and during the initial montage. Mid-montage HELP stopped presentation and left the current priority question with obtained findings retained. Subsequent observations and pause/resume did not bring back a stale frame.
- “Back to the question” stopped follow-up presentation and retained the obtained handoff state. No physiological penalty or duplicate support was observed.
- Incorrect wait/observe, assume-improvement, and resolved-shock choices provided local feedback and retained the relevant question. All four prescription/access facts remained visible before verification/start.
- Finish/replay worked. Existing v0.8 response progress was accepted directly. Earlier Pocket progress remained1/4 on entry; returning through Other modes to the guided story retained its decision state. No complete historical-mode rerun is claimed.

## Audio evidence

Bundled HTML media playback was verified, rather than inferring it from the SOUND ON label:

| UI action | Read-only media observation |
| --- | --- |
| Resume with voice + sound | `guide-response.mp3`, readyState4, paused=false, currentTime0.290s; later ended=true at duration2.88s |
| Replay narration then pause | paused=true and currentTime0 |
| Volume0%, then Test voice + sound | remained paused at0 |
| Volume30%, then Test voice + sound | paused=false, readyState4, currentTime advanced from0.029s |
| Quiet reload | no selected media source, paused=true, currentTime0 |
| Resume after earlier-mode return | `guide-decision.mp3`, readyState4, paused=false, currentTime5.570s of6.96s |
| Fresh Start with voice + sound | `guide-report.mp3`, readyState4, paused=false, currentTime0.047s |

Only one narrator media element was present in the guided mode and it was removed on leaving for Pocket. Replay, choices and pause reused/stopped the single element. Volume selection persisted across reload. Mute and test/replay controls worked without blocking play. Actual blocked-playback recovery was not forced in the browser; automated audio tests cover that failure path. The browser's advancing media timeline does **not** establish audibility on Rafael's speaker, speech clarity, or subjective sound quality. Web Audio cue audibility was not independently heard.

## Layout and final retest

Observed document client and scroll dimensions matched at390×844 and320×568. Tested compact screens included welcome, montage, long incorrect-priority feedback, prescription, follow-up/handoff, completion and pause. Patient art, vital row and required choices stayed in the viewport. Tested controls measured at least44px; compact prescription choice292×56.38px, narration/pause44×44px, footer controls44px high. All four compact prescription facts fit in a58px block with no internal overflow.

QA identified a visible horizontal scrollbar inside the compact pause panel: the range input's default margin made its content278px wide in a276px box. Integration removed that margin. Final retest showed pause content client/scroll276×434, with no scrollbar; its buttons and slider remained44px high and fully visible.

Source review also flagged a sound toggle rerender during montage. Integration corrected it before the browser pass; the mute-during-montage interaction above verified the correction.

## Checks and evidence

Independent `npm test`:173 passed,0 failed. Independent `node --check` passed for `story-guide.js`, `story-audio.js`, `story-game.js`, `app.js`, and `phone-sw.js`. Integration separately checked all browser modules and the final diff.

- [390×844 guided priority question](guided-story-390.jpg)
- [320×568 guided prescription question](guided-story-320.jpg)

Screenshots are the same bytes captured and visually inspected after the final compact slider fix.

Remaining limits: physical touchscreen comfort; Safari, PWA/offline launch and mobile audio policies; actual speaker output and narration quality; human enjoyment and timing; clinical validation. Those are not established by this browser/engine pass. Publication and live verification belong to integration.
