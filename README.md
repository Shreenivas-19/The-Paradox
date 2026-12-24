# The Paradox

Forty interactive stories about identity, knowledge, ethics, minds, existence, religion, logic, politics, love and technology.

## Start here

Extract the whole ZIP before opening the website. Keep all the files together.

- On Windows, double-click **Start-Windows.cmd**. It starts Python and opens your default browser. If Python is unavailable, it tries the browser-only edition.
- On macOS or Linux, open a terminal in this folder and run `python3 server.py`.
- Any platform with a modern browser can open **dist/index.html** directly. File-based browser storage depends on browser settings. Use the Python launcher for persistent local database storage.

The launcher uses Python 3.9 or later with the standard library and SQLite. No packages, build step, API key or network access are required. The normal local address is [http://127.0.0.1:8765/](http://127.0.0.1:8765/). Leave the terminal open while playing. Stop it with Ctrl+C. If another app is using that port, use `python server.py --port 8766` or the corresponding python3 command. Add `--no-browser` to open the address manually.

## Your first visit

1. Start with the teleportation chamber. Make a choice, see the consequence and answer a second dilemma. Select a position in the reflection or choose uncertainty.
2. Click **Scene lab** in any experiment to try out its model. Move the slider or press **Play model**. It leaves your recorded decisions unchanged. In The Third Door, compare switching and staying over 1,000 trials. In The Last Rupee, type an amount or step by ₹1.
3. Use **Rewind** or any completed step along the bottom of the scene to return to an earlier choice. **My choices** shows the first instinct and the path taken. **Replay** starts a fresh visit.
4. Open **Explore**. In Iceberg, select a layer or scroll over the ice. Universe links experiments as stars. Tree puts four stories on each subject branch. Complete one story on a branch to unlock a connection to another subject. Complete all four to unlock a final synthesis question. All 40 core experiments remain accessible from the beginning. Search finds titles, subjects, reasoning checks and concepts.
5. **Journal** contains dated visits, one editable note per experiment and bookmarks. Revisit a past entry to compare your previous answer. **Insights** shows the latest position per experiment. Different leanings in a theme prompt a comparison, and you can record context for that pairing. These counts are for reflection. They have no clinical or psychometric validity.

Use number keys 1, 2 or 3 to choose an available answer. Tab and Enter work across the main controls. Escape closes dialogs. Drag the sculpture in Insights or focus it and use arrow keys. You can also test two optical illusions there. The speaker starts muted. Enable sound before adjusting music, environmental audio and effects. Settings also has reduced motion and lighter graphics.

## Privacy and backups

The hosted and file-based editions store data in the current browser. Python mode adds a local SQLite copy at `~/.the-paradox/journal.sqlite3`. A cookie selects a browser profile in that database. Keep to one tab when editing. SQLite rejects stale revisions. If a conflict is reported, export your changes before reloading. Clearing cookies can disconnect a profile from its database copy. A private window, a different address, a different device and a new browser each have separate storage.

Use **Settings → Export JSON** before switching devices or clearing browser data. Use **Import backup** on the other device and review the confirmation before replacing its journal. Backups include private notes in plain text. The local server only listens on the loopback address and is intended for individual use. Avoid using a shared browser for private reflections.

## Project files

- `dist/index.html` and `dist/style.css` hold the shell and responsive styling.
- `dist/js/stories.js` contains the original scenarios, branches, outcomes, questions and reference links.
- `dist/js/engine.js` handles choices, state validation and comparisons.
- `dist/js/stage.js` handles motion, artwork transitions and audio mixing.
- `dist/js/lab.js` contains all 40 interactive models.
- `dist/js/maps.js` contains the three exploration modes and 3D sculpture.
- `dist/js/app.js` handles navigation, the journal, import and export.
- `server.py` provides local HTTP service and the SQLite API. Static hosting only needs the contents of `dist`.

## Verification

Run `python server.py --check` and `python -B tests/test_server.py -v`. For the exhaustive story and lab tests run `node tests/routes.cjs` and `node tests/templates.cjs` with Node.js 18 or later. Node is only needed to run those development checks and the optional integration fixture.

## Art, audio and further reading

The scene artwork and iceberg were generated for this project. The music, rain, shore, wind and interaction effects are original generated recordings edited into local MP3 assets. Cormorant Garamond, DM Sans and DM Mono are bundled with their open font licenses in `dist/fonts`.

Stories are fictional variations on philosophical questions. The lab models are illustrations with explicit simplifying assumptions. The final **Further reading** links lead to relevant articles in the [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/). Those external articles require an internet connection.

