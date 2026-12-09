# Situation-only entry v0.8.2 — targeted independent QA

Reviewer: coordinated QA agent (`/root/qa`), separate from the integration owner. December 9, 2026. Local candidate only; deployment verification belongs to integration.

**Passed, no blocking defect found.** Tested the real cloud Chrome preview at `http://127.0.0.1:4173/` with ordinary UI actions and read-only DOM measurements. A temporary ignored iframe provided320×568; it was removed afterward. No game-state or storage injection.

## Entry and navigation

Opened each historical entry hash as an actual iframe document: `#pocket`, `#hospital`, `#rhythm`, and `#story`. Every entry rendered the guided bedside case with the new situation-based welcome, question and lettered answers. Also navigated directly to the preview root without a hash and verified the same guided entry.

No hospital or movement canvas, D-pad, or answer SVG arrow was present in the rendered document. The narration control visibly says **Listen**. The scene remains the bedside patient, monitor and colleague.

Pause contained only Resume guided shift, voice/sound volume, Test voice + sound, and Motion. There were no old-mode or A-line exit controls. Completion offered only **Try the case again**; replay returned to the initial question. Old source/save retention was not changed by this QA, and this release's intended entry behavior no longer exposes those modes.

## Compact playable pass

Completed all five decisions at320×568: help/assessment bundle, priority, explicit verification/start, obtained patient/access/pressure follow-up, and ongoing-care handoff. Assessment and follow-up presentations advanced automatically. Tested the incorrect wait-and-see answer and local retry. Four prescription/access facts remained visible before start. Obtained follow-up displayedMAP66/HR106, prior-hour urine18mL and continuing support. Completed and replayed successfully.

Measured document client/scroll dimensions both320×568, including long priority feedback. Opening answer controls were292×56.38px and292×44.69px; Listen52×44px. Labels wrapped inside their controls, the patient and vitals remained visible, and no page scrolling was needed. Pause and completion were also inspected for unwanted navigation controls.

Independent `npm test`:173 passed,0 failed. Independent syntax checks passed for `app.js`, `story-game.js`, `story-guide.js`, and `phone-sw.js`.

One useful visual confirmation: [compact question without navigation arrows](situation-only-320.jpg). This is the exact captured and inspected browser image after the final patch. The actual preview remained open at the new default welcome.

This targeted pass does not repeat the previous audio, cancellation or historical-save suite, and does not establish phone speaker output, Safari/PWA behavior, enjoyment or clinical validation. See the v0.8.1 guided playtest for the preceding broader evidence.
