RUMI'S READING QUEST
Unzip the entire folder and open index.html in Chrome or Safari.
Keep assets, JavaScript and CSS alongside index.html.
Arrow keys or WASD move the character. Touch buttons also work.
50 missions, five themed areas, three difficulty settings, reading bosses and cosmetic rewards.
Three hearts: losing one returns to the last completed mission; losing all restarts mission 1.
Incorrect reading selections do not cost hearts. No timer.
Progress and history are stored in browser localStorage. Use Parent dashboard > Export score and history to save a TXT file. Browser security prevents automatic writing to a local TXT file. Keep using the same browser and file location for progress. If local file storage is blocked, serve the folder with python3 -m http.server 8000 and open http://localhost:8000.
Artwork: original simplified SVG fan-game characters; Mira and Zoey are recolored variants, not unique character illustrations. Animation uses bobbing and facing changes, not frame-by-frame sprite sheets. Bosses are reading challenges, not combat. No official music or assets.

V5: Level 1 is peaceful. Level 2 introduces solid walls. Levels 3–50 require defeating demons before selecting answers. Hold Space or the Attack touch button to swing. A starter sword is automatically available; reward blades increase reach. Bosses take three hits. Combat victories are recorded in the history. Existing browser storage key is unchanged.

V6: Math Academy, cumulative math rewards, gear effects, word audio after 60 active seconds. Audio uses browser speech synthesis (whole words, not individual phonemes).

V8: Illustrated SVG pets, richer scenery, optional treasure chests from level 2 (8 coins per unique level), parent word-practice buttons. Browser speech synthesis remains whole-word audio. Syntax checked; interactive browser testing not performed.
V9: illustrated navigation, letter-building spelling, visual math menu, countdown and reset preservation. Whole-word speech only.

V11: directional SVG pose frames, animated sword swing, five illustrated SVG arena backgrounds, adaptive weighted practice for mixed math and phonics/spelling. Combat difficulty stays independent. Parent dashboard toggle. Art is vector-based; side poses are stylized and sword hit detection remains radial. Browser gameplay/audio not verified.

V12: randomized reachable layouts, three demon illustrations, selectable system speech with offline fallback. Phoneme clips unchanged.

V13: PCM audio edge fades and trailing silence; avoid canceling idle system speech; offline audio test in Settings. System voice output is controlled by the browser/OS.
