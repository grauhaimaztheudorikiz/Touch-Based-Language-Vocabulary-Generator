# Nerisian A Word Generator

Nerisian A is a touch-based constructed language built from units of touch called **thigemes**. This browser app generates and displays roots, morphemes, and compound names in its script and three romanizations.

## Features

- Generate random roots using adjustable weights for native words and words from Substrates 1 and 2. Each origin has its own allowed thigemes, root lengths, and mora caps.
- Toggle **Words of unknown origin** to mark roots that fit more than one origin as unknown.
- Generate names from two different roots, with an option to require the same origin.
- Generate native morphemes of one or two thigemes.
- View Nguyen-Reclamación, Utula-Schmid, and Williams-Nakamura together. Vocabulary edits use Nguyen-Reclamación.
- Switch script display between horizontal and vertical in Words, Morphemes, Names, and Vocabulary. Vertical is the default. A shared Letter Size slider controls the script size across these tabs.
- Set per-origin Thigeme Frequency and maximum consecutive repetitions in Origin Settings. Each origin can be reset separately.
- Write vertically in Notepad using the physical or on-screen keyboard. Columns start at the upper left and continue to the right. All 26 letter keys use the human transcription mapping. Space inserts a dot, period inserts two side-by-side dots, and enter starts a column. Backspace or delete removes the preceding letter and any column break at the cursor. Show Input opens an editable text view, and Show Other Romanizations displays Utula-Schmid and Williams-Nakamura below it. Clear empties the canvas. Letter Size, Letter Spacing, and Line Spacing control the canvas layout.
- Save words to the vocabulary, edit romanizations and translations, add entries manually, and remove entries. The generator avoids romanizations already in the vocabulary.
- Transcribe human loan words using the built-in letter conversion rules.
- Consult the letter table for script forms, romanizations, transcription hints, and touch descriptions.

Vocabulary, origin settings, and the notepad are saved in the browser's local storage. They are specific to the browser and site or local file context.

Utula-Schmid inserts `a` between the mapped consonant symbols and omits the apostrophe at word edges. A lone `i` is shown as `a`. Williams-Nakamura writes the optional `l` when the preceding syllable ends in the same vowel.

## Run locally

Keep the files together and open `index.html` in a browser. No installation or build step is needed.

## Publish with GitHub Pages

1. Put `index.html`, `styles.css`, `app.js`, `notepad.js`, and `README.md` in the repository root and push them to GitHub.
2. In the repository settings, open **Pages** and select **Deploy from a branch** as the source.
3. Choose the branch containing the files and the `/(root)` folder, then save.
4. Open the Pages URL shown after deployment completes.

## Files

- `index.html` contains the page structure and links to the stylesheet and script.
- `styles.css` contains the interface styles and responsive layout.
- `app.js` contains the thigeme definitions, SVG drawing code, generation rules, vocabulary handling, and interface interactions.
- `notepad.js` contains the vertical writing canvas, keyboard, and cursor controls.
