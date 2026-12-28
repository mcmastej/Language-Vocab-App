# V12.3.0 Korean Memory Game — Grammar Stack 8

Adds Grammar Stack 8 (G070–G079) to both Reading/Listening and Speaking/Writing, with ten approved scenes, translations, breakdowns and grammar notes and 60 new close distractors. Totals: eight stacks, 80 Grammar cards and 480 distractors. Six distractors per card, three randomly selected plus the correct sentence, shuffled into four choices. All established scoring, memory intervals, corrective review, missed-card-first restart, and ten-card completion behavior remain unchanged. The tested V12.2.1 audio startup adjustments remain in place. All previous cards, distractors and images remain unchanged; Vocab remains hidden.

Deployment from V12.2.1: extract this update-only ZIP and upload its contents to the GitHub Pages repository root. Replace app.js, grammar.js, index.html and README.md, and add G070.jpg–G079.jpg. Each new JPEG is exactly 600 × 600 pixels, exported from the approved Stack 8 collage. Preserve existing assets and other files.

## Previous release: V12.2.1

# V12.2.1 Korean Memory Game — Grammar audio startup adjustment

Addresses intermittent clipping of the beginning of Grammar audio prompts. Grammar no longer cancels an idle speech-synthesis session immediately before speaking. If active speech must be cancelled, the next Grammar utterance waits for a 300 ms settling interval. Automatic subsequent-card prompts allow an additional minimum 180 ms preparation interval. A first-card prompt still begins directly in the user interaction when the speech engine is idle, preserving browser audio activation. Abandoned or superseded audio requests are ignored. Corrective replay uses the same startup protection.

The spoken sentence, Korean language/rate, image visibility through audio completion, memory interval, error safeguards, all seven stacks, card data, distractors, images and other gameplay remain unchanged. Alphabet and Vocab speech calls retain their existing behavior. No tone, added words, or second playback is introduced. Actual device testing is necessary to establish whether the clipping is resolved.

Deployment from V12.2.0: replace app.js, index.html and README.md in the GitHub Pages repository root. Retain all remaining files, including grammar.js and all images.

## Previous release: V12.2.0

# V12.2.0 Korean Memory Game — Grammar Stack 7

Adds Grammar Stack 7 (G060–G069) to both Reading/Listening and Speaking/Writing. Ten approved images, English meanings, sentence breakdowns, grammar notes, and 60 new close distractors are included. There are now 70 Grammar cards, 420 distractors, and seven stacks. The tested six-distractor pool, four randomly ordered choices, audio-synced image prompt, level-based memory delay, answer matching, corrective review, missed-card-first retry and ten-card completion behavior are unchanged. Vocab remains hidden. All previous grammar cards and distractors remain unchanged.

Deployment from V12.1.1: extract the update-only ZIP and upload its contents to the GitHub Pages repository root, replacing app.js, grammar.js, index.html, and README.md and adding G060.jpg–G069.jpg. Each new JPEG is exactly 600 × 600 pixels, exported from the approved source collage. Existing images and other files remain in place.

## Previous release: V12.1.1

# V12.1.1 Korean Memory Game — Expanded Grammar distractor pools

Adds three near-match distractors to each of the 60 existing Grammar Reading/Listening cards (G000–G059). All 180 previously tested distractors and all 60 correct sentences are preserved. Each card now has six distractors, for a total of 360. The new variants introduce another contrast in vocabulary or grammar, with one or two changed words relative to the correct sentence.

The existing V12.1.0 game engine already selects three unique distractors at random from each card's pool and shuffles them with the correct answer. Four written choices are displayed, with 20 possible sets of three distractors per card. The selection is not restricted to balanced groups. No gameplay logic, images, audio, Speaking/Writing, Alphabet, or hidden Vocab data or code have been changed.

Deployment from V12.1.0: extract this update-only ZIP and replace **grammar.js**, **index.html**, and **README.md** at the GitHub Pages repository root. Keep all remaining files and images. The displayed release number and grammar.js cache URL are updated to V12.1.1; unchanged app.js and styles.css retain their existing cache URLs.

## Previous release: V12.1.0

# V12.1.0 Korean Memory Game — Contrastive listening across all six Grammar stacks

Extends the tested V12.0.0 Stack 6 Reading/Listening format to Stacks 1–5. All six stacks now show the associated image while the original Korean sentence is spoken once, then the existing level-dependent blank interval, then four shuffled written sentences. Three curated distractors use one or two meaningful word or grammar changes. There is no Repeat Audio during answer selection. Incorrect-answer highlighting, corrective audio, breakdown, missed-card-first restart and ten-card progression are retained. The audio/image failure safeguards are retained for all six stacks.

Adds 150 distractors (three each for G000–G049), preserving the original 30 for G050–G059. Each new set uses two independent contrasts, individually and in combination. All 60 original sentences and breakdowns, 185 images, Speaking/Writing, Alphabet, Vocab data and code remain unchanged. Vocab stays hidden. Device TTS remains unchanged.

Configuration: `GRAMMAR_CONTRASTIVE_STACKS = new Set([1,2,3,4,5,6])`; `GRAMMAR_LISTENING_DISTRACTORS` contains 180 variants across all 60 cards. Additional validated variants may be appended later. `ENABLE_VOCAB = false` remains reversible.

Deployment from V12.0.0: extract the update-only ZIP and replace `app.js`, `grammar.js`, `index.html`, and `README.md` in the GitHub Pages root. No image uploads are necessary. The complete archive retains the existing App-Files and Images layout. JS/CSS URLs are versioned in HTML.

## Previous release: V12.0.0

# V12.0.0 Korean Memory Game — Stack 6 contrastive listening pilot

Grammar Stack 6 Reading/Listening returns to the V10 image + single automatic Korean device-TTS prompt, followed by the existing level-dependent blank interval and four vertically stacked Korean sentences. One is the exact spoken sentence; three are manually curated near-matches, not sentences from other cards. Each differs by one or two meaningful word/grammar changes. The variants form balanced two-contrast sets to avoid making the correct answer identifiable simply by majority wording. Choices are shuffled each round, including retries. No repeat audio, typing, or speech input is offered during pilot answer selection. Incorrect selections show red/green choices and a highlighted selected/correct sentence comparison, corrective audio, breakdown, and missed-card-first restart. Correct answers advance automatically; all ten unique cards are required for completion.

The pilot stops without scoring if audio fails or times out; return Home and retry. This prevents an image-only question from being treated as a listening assessment. Device TTS is unchanged; no new audio assets or external services. Stacks 1–5 Reading/Listening, all Speaking/Writing, Alphabet, hidden Vocab, existing answer equivalencies, original sentences and images are retained.

Configuration: `GRAMMAR_CONTRASTIVE_STACKS = new Set([6])`. `GRAMMAR_LISTENING_DISTRACTORS` in grammar.js holds three variants per image ID (G050–G059). Future pools can be expanded; three distinct non-equivalent variants are selected per round. Add validated pools before enabling another stack. `ENABLE_VOCAB = false` remains reversible.

Deployment from V11.0.0: replace `app.js`, `grammar.js`, `index.html`, and `README.md` in the GitHub Pages root. The complete archive retains the App-Files and Images layout; deploy as in previous releases. The 185 images, words.js, styles.css, and manifest.json are unchanged. The HTML versions both app.js and grammar.js to reduce stale-cache conflicts.

## Previous release: V11.0.0

# V11.0.0 Korean Memory Game — Stack 6 sentence reproduction pilot

Grammar Stack 6 Reading/Listening retains the image and single automatic Korean device-TTS prompt, followed by the existing level-dependent blank interval. Instead of multiple-choice sentences, the learner types or speaks the entire sentence using the existing Speaking/Writing input interface and presses Submit. No prompt replay or answer choices are provided. Existing Korean answer normalization (including 좀/조금 and -고요/-구요), corrective highlighting, submitted/correct answer comparison, review audio, breakdown, missed-card-first retry and 10-card progression are retained. Stacks 1–5 Reading/Listening retain sentence/audio prompts, image choices and Repeat Audio. All Speaking/Writing modes, Alphabet and study content remain intact; Vocab remains hidden.

Configuration: `GRAMMAR_REPRODUCTION_STACKS = new Set([6])` controls the pilot. `ENABLE_VOCAB = false` remains reversible. The existing image-load and device-TTS fallback behavior is retained (if speech fails, the visual prompt remains for at least two seconds). Grammar speech recognition ignores results from an abandoned or completed answer stage. Speech input availability depends on the browser; typing remains available.

Deployment from V10.0.0: replace only `app.js`, `index.html`, and `README.md` at the GitHub Pages root using the update-only ZIP. The full archive retains the existing App-Files and Images layout; deploy their contents flat in the repository root. All 185 images, grammar.js, words.js, manifest.json and styles.css are unchanged. HTML uses versioned JS/CSS URLs.

## Previous release: V10.0.0 — Stack 6 Reading/Listening pilot

V10.0.0 hid Vocab without deleting any Vocab data, images, or gameplay. Grammar Stack 6 alone uses an image with one automatic Korean TTS prompt, then the existing level-based blank interval, then four vertically stacked Korean sentence choices from Stack 6. Repeat Audio is unavailable during this pilot's answer selection; review audio and breakdowns remain available after an incorrect answer. Stacks 1–5 retain sentence/audio prompts, image choices and Repeat Audio. Speaking/Writing and Alphabet remain unchanged. All 60 grammar sentences, 125 vocabulary words and 185 images are retained. Audio generation remains device TTS.

Historical V10.0.0 configuration: `ENABLE_VOCAB = false` hid Vocab. `GRAMMAR_SENTENCE_CHOICE_STACKS = new Set([6])` controlled the previous pilot (replaced in V11.0.0). A cold image cache waits for the image to load before speech begins; if TTS reports an error, the pilot retains the image for at least two seconds. Leaving a round invalidates pending speech callbacks. The original 30-second speech completion watchdog is retained.

The V10.0.0 update changed four files (`index.html`, `app.js`, `styles.css`, `README.md`). For V11.0.0, follow the deployment instructions at the top of this document.

Previous release V9.4.1: accepts colloquial -구요 in place of standard -고요 in Grammar and Vocab Speaking/Writing, with equivalent endings excluded from Grammar error highlighting. 125 vocabulary words in five stacks and 60 grammar sentences in six stacks. Grammar Stack 6 is available in both modes. Grammar and Vocab retain missed-card-first retries; fresh starts and completion restarts remain randomized.

# V9.1.3 Korean Memory Game

Adds Grammar Stack 3 (G020–G029), multiline auto-expanding Grammar Speaking/Writing input, and automatic highlighting of mismatched text on incorrect answers. Both Grammar modes support all four stacks. The Vocab and Alphabet engines are unchanged.

# V9.1.2 Korean Memory Game

V9.1.2 updates Grammar Speaking/Writing: standalone 좀 and 조금 are interchangeable in submitted answers; on an incorrect answer, the learner’s submitted text is retained above the correct sentence for comparison. Vocab and Alphabet are unchanged.

# V8.2.2 Korean Memory Game — Vocab + Grammar

V8.0 preserves the verified V7.2 Vocab games and introduces a separate Grammar branch.

## App hierarchy
- Vocab
  - Speaking/Writing
  - Listening/Reading
- Grammar
  - Answering a Question

## Grammar prototype
The first Grammar deck uses two existing images:
- `000.jpg`: "What fruit is this?" / `이 과일은 뭐예요?`
  - Exact answer: `이 과일은 사과예요`
- `001.jpg`: "Is this a dog or a cat?" / `이게 개예요, 아니면 고양이예요?`
  - Exact answer: `이게 고양이예요`

`이게` is used consistently in both the second question and its answer.

### Grammar flow
- Cards are shuffled at the beginning.
- The Korean question is spoken automatically when a card appears.
- A speaker button replays the question.
- Answers can be typed or entered with browser speech recognition.
- Answer checking is exact apart from leading/trailing/repeated whitespace normalization.
- Correct cards are completed and removed.
- Incorrect cards reveal the correct answer and are appended to the back of the stack.
- The deck ends only after every card has been answered correctly.
- Progress is shown as Completed X / 2.

## Development notes
- All 30 Vocab images remain root-level.
- Grammar reuses existing images rather than duplicating them.
- Grammar content is stored separately in `grammar.js` for future expansion.
- Service worker remains disabled during development/testing.

## V8.1
Grammar → Answering a Question now contains 10 cards using images 000.jpg–009.jpg.
Cards 002–009 add beginner grammar practice involving counters, colors, alternatives,
location particles, possession/content, and progressive actions.

The established Grammar behavior is unchanged:
- Korean question is spoken automatically once.
- Speaker button replays the Korean question.
- English and Korean prompts remain visible.
- Exact Korean answer checking is retained.
- Incorrect cards show the correct answer and return to the back of the stack.
- The game completes only after all 10 cards have been answered correctly.

## V8.2
Grammar incorrect-answer feedback now includes:
- the learner's submitted answer;
- the correct Korean answer;
- a speaker button that plays the correct Korean answer for study.

The answer-audio button currently uses the same browser speech-synthesis system as the
question audio. Dedicated prerecorded/generated Korean audio assets are intentionally
deferred to the next audio-focused iteration.

## V8.2.1 hotfix
Fixes the Grammar incorrect-answer review visibility regression.
After an incorrect answer, the learner now sees:
- their submitted answer;
- the correct answer;
- the speaker button for the correct answer;
- the Try later button.

The global `.hidden` utility is now authoritative (`display:none !important`) so
component display rules cannot accidentally reveal/hide the wrong feedback elements.

## V8.2.2 answer-matching fix
Korean answer comparison now ignores:
- spaces and other whitespace;
- punctuation such as periods and commas;
- symbol characters.

Korean wording itself remains exact. For example, `세권` and `세 권` are treated as
the same answer, and a final period does not affect correctness.


## V8.3 Korean-first Grammar breakdown
- Grammar cards show only the Korean question during normal play; the English question is hidden from the initial card.
- A Break it down panel contains the English translation and word/root/particle/conjugation analysis.
- The answer breakdown and grammar note become available only after the learner submits, so the help panel cannot reveal the answer beforehand.
- English translation and linguistic analysis are confined to the breakdown panel.


## V8.5 separate breakdown controls
- `Breakdown question` is available with the Korean question.
- `Breakdown answer` remains hidden until the learner submits an answer.
- Question and answer breakdowns open independently.
- English translations and linguistic analysis remain confined to breakdown content.


## V8.5 — 50-word vocab bank and stacks
- Vocabulary expanded from 30 to 50 words/images.
- Stack 1: 000–024 (25 words).
- Stack 2: 025–049 (25 words).
- Stack selection appears after choosing Speaking/Writing or Listening/Reading.
- Each selected stack shuffles independently; Listening/Reading distractors come from the active stack.
- Existing Grammar behavior and V8.3.1 question/answer breakdowns are preserved.

### Download packaging
The ZIP is organized into `Images/` and `App-Files/` only for easier file management. When publishing to GitHub Pages, upload the contents of both folders together into the repository root, as before. The application itself still uses root-level image paths.


## V8.5
After an incorrect Vocab answer, a Translation button is available. The English meaning remains hidden until the learner taps the button. This applies to both Speaking/Writing and Listening/Reading.

## V8.5
- Vocabulary expanded to 75 words/images.
- Vocab Stack 3 contains words 050–074.
- All three 25-word stacks are available in Speaking/Writing and Listening/Reading.
- The version number at the bottom of the page is updated to V8.5.
- V8.4.1 incorrect-answer Translation behavior is preserved.

## V8.5.1 vocabulary audit
A programmatic audit of all 75 Korean vocabulary entries found 75 unique entries:
- Stack 1 (000–024): 25 unique
- Stack 2 (025–049): 25 unique
- Stack 3 (050–074): 25 unique
- Across all stacks: 75 unique

No vocabulary replacements were necessary. The webpage footer version, which had remained stale, is corrected to V8.5.1.

## V8.5.2 image-quality correction
- Replaced low-detail icon-style images 066–074 with realistic photographic-style image cues.
- Stack 3 image files 050–074 were audited and normalized as 600×600 JPEG files.
- Vocabulary and game behavior are unchanged.
- All 75 vocabulary entries remain unique.
- Page footer updated to V8.5.2.

## V8.5.3 Stack 3 image audit
- Audited every Stack 3 vocabulary image from 050 through 074.
- Replaced all 25 Stack 3 image assets with clean, realistic/semi-realistic image cues.
- Removed source-grid numbers, labels, adjacent-image fragments, and icon-style placeholders.
- Verified every Stack 3 image is a 600×600 JPEG.
- Verified each image filename 050.jpg–074.jpg maps directly to vocabulary slot 050–074 in words.js.
- Vocabulary content and game logic are unchanged.
- All 75 vocabulary entries remain unique.
- Page footer updated to V8.5.3.

## V8.6.0
- Added Vocab Stack 4 (075–099) to both Vocab modes.
- 100 total vocabulary entries; full exact-Hangul duplicate audit passed: 100/100 unique.
- Images 075.jpg–099.jpg are verified 600×600 JPEGs.
- Image crops exclude printed numbers, labels, borders, and adjacent tiles.
- Existing Grammar and Vocab behavior is preserved.
- Visible footer updated and verified as V8.6.0.

## V8.6.1
- Regenerated all Stack 4 images (075–099) from the new clean, text-free source.
- Final files 075.jpg–099.jpg are verified 600×600 JPEGs.
- No numbers, labels, or neighboring-image fragments are included.
- Cross-reference against 000–074 found no duplicate word+meaning entries.
- Same Korean spelling with a genuinely different meaning is permitted by design.
- Vocab/Grammar logic is unchanged.
- Visible footer updated and verified as V8.6.1.

## V8.6.2
- Rebuilt all Stack 4 images (075–099) from a clean 5×5 grid made only of square photographic cells.
- Extracted exact cell interiors while excluding the thin grid separator lines.
- No source numbers, vocabulary labels, headers, footers, or card UI are present.
- Verified all 25 final Stack 4 files are individual 600×600 JPEGs.
- Cross-reference against 000–074 passed: no duplicate word+meaning entries.
- Same Korean spelling with a different meaning remains allowed.
- Visible page footer updated and verified as V8.6.2.

## V8.6.3
- Regenerated Stack 4 using a widely spaced 5×5 photo grid.
- Detected each photo region independently from the white gutters.
- Applied an additional inward safety margin before extraction.
- Saved 075.jpg–099.jpg as individual 600×600 high-quality JPEG files.
- Verified all 25 output dimensions/formats and exact words.js filename mapping.
- Duplicate word+meaning audit against 000–074 passed.
- Visible footer updated and verified as V8.6.3.

## V8.6.4
- Regenerated all Stack 4 images using the accepted widely spaced 5×5 source-grid standard.
- Each of the 25 source cells uses a distinct image; no image is intentionally reused within Stack 4.
- Each photo region was detected independently and cropped with an inward safety margin.
- 075.jpg–099.jpg are verified individual 600×600 high-quality JPEG files.
- Filename-to-vocabulary mapping was verified.
- Duplicate word+meaning audit against 000–074 passed.
- Visible footer updated and verified as V8.6.4.

## V8.6.5
- Replaced 090.jpg (인터넷) with a computer connected to the internet.
- Replaced 075.jpg (목말라요) with a visibly thirsty person holding water.
- Both are verified 600×600 JPEGs using the spaced-grid safety-margin method.
- Footer verified as V8.6.5.

## V8.7.0
- Added Vocab Stack 5 (100–124) to Speaking/Writing and Listening/Reading.
- Vocabulary bank expanded to 125 entries.
- Exact Korean duplicate audit passed: 125/125 unique strings.
- Stack 5 images use the accepted spaced-grid + inward-safety-margin extraction standard.
- 100.jpg–124.jpg are verified individual 600×600 high-quality JPEGs.
- Each Stack 5 slot uses a distinct source tile; no image file is reused.
- Visible footer updated and verified as V8.7.0.

## V8.7.1
- Replaced 102.jpg (운동 / exercise) with a person lifting weights.
- Replaced 122.jpg (여행 / travel) with a traveler carrying a suitcase at an airport.
- Both replacement images are verified 600×600 high-quality JPEGs.
- Added additional vertical spacing before Home/Back navigation controls.
- Grammar answer input no longer receives automatic focus when a card loads.
- On mobile, the keyboard now remains closed until the learner manually taps the answer field.
- Visible footer updated and verified as V8.7.1.


## V8.8.0
- Each 25-word Vocab stack presents every word only once per attempt, in random order.
- Any incorrect answer keeps the existing restart-from-beginning behavior.
- Perfect 25/25 opens a Congratulations screen with Restart Stack and Back to Vocab Stacks.
- Restart restores and reshuffles all 25 words.
- Applies to Speaking/Writing and Listening/Reading.
- Replaced 109.jpg (쌀) with a bag of uncooked rice.
- Footer updated to V8.8.0.

## V8.8.2
- Corrected Stack 1 using caption-free imagery and gutter-based extraction.
- Stack 1 replaced with the user-selected 25 words and corresponding 600×600 JPEGs.
- Stacks 2–5 and Grammar unchanged.

## V8.8.3
- Built from the V8.8.2 benchmark.
- Replaced Vocab Stack 2 (025–049) with the user-selected workplace vocabulary.
- Replaced 025.jpg–049.jpg using the validated gutter-detection image workflow.
- Final images are 600×600 JPEGs.
- Stack 1 and Stacks 3–5 unchanged; Grammar unchanged.
- Footer updated to V8.8.3.

## V8.8.4
- Replaced Stack 1 images 000–024 with the approved regenerated set.
- Used gutter detection, inward safety margin, square crop, and 600×600 JPEG output.
- Vocabulary, other stacks, Grammar, and gameplay unchanged.
- Footer V8.8.4.

## V8.9.1
- Built from tested V8.8.6.
- Added Alphabet home section with Speaking/Writing and Reading/Listening.
- Added Alphabet 1, 2, and 3 as list-only screens.
- Vocab and Grammar unchanged.
- Footer V8.9.1.

## V8.9.1
- Home order changed to Alphabet → Vocab → Grammar.
- Alphabet 3 now displays only the 15 Korean words.
- Removed English translations and jamo breakdowns from Alphabet 3.
- Existing Vocab and Grammar behavior unchanged.

## V8.9.2
- Built from V8.9.1 benchmark.
- Reading/Listening now appears before Speaking/Writing in Alphabet, Vocab, and Grammar.
- Alphabet 1 and 2 now have mastery-queue gameplay in both modes.
- Romanization added, including ㅇ = ng.
- Reading/Listening: Hangul + Korean TTS for 2 seconds, then four randomized romanization choices.
- Speaking/Writing: romanization for 2 seconds, then typed Hangul response.
- Incorrect Alphabet cards go to the back of the queue until mastered.
- Alphabet 3 remains a Korean-only list.
- Existing Grammar Answering a Question is under Speaking/Writing. Reading/Listening is shown first as a disabled placeholder until its gameplay is defined.
- Existing Vocab gameplay is preserved.

## V8.9.3
- Built from V8.9.2.
- Alphabet 1/2 Reading/Listening incorrect answers now keep all four choices visible; wrong stays red, correct stays green, and Next appears below the choices.
- Alphabet 3 now uses identical gameplay in Reading/Listening and Speaking/Writing.
- Alphabet 3 displays a Korean word, automatically plays Korean audio once, and keeps the target visible while the learner copies it.
- Added replay-audio, Translation reveal, typed Korean input, and Korean speech recognition for Alphabet 3.
- Incorrect Alphabet 3 cards return to the back of the queue until mastered.

## V8.9.4
- Built from the V8.9.3 benchmark candidate.
- Alphabet 3 correct answers no longer auto-advance; Correct! remains visible and Next is shown.
- Alphabet 3 incorrect feedback now says only Incorrect; the correct word is not revealed in feedback.
- Incorrect cards remain queued at the back for later retry.
- Submission remains locked after either result, preventing same-card resubmission.
- Removed the separate Alphabet 3 input instruction label.
- Added "Type or speak the Korean word" as the input placeholder.
- Existing target word, audio replay, Translation, microphone, Submit, and mastery-queue behavior retained.

## V8.9.5
- Built from V8.9.4.
- Alphabet 3 now uses one action button instead of separate Submit and Next buttons.
- Each new card begins with Submit.
- After either Correct or Incorrect feedback, the same button changes to Next.
- Pressing Next advances to the next queued card, then resets the button to Submit.
- Existing mastery queue, audio, translation, typing, and speech recognition are unchanged.

## V8.9.6
- Built from V8.9.5.
- Alphabet navigation is now stack-first: Alphabet → Alphabet 1/2/3.
- Alphabet 1 and 2 then offer Reading/Listening first and Speaking/Writing second.
- Alphabet 3 bypasses mode selection and goes directly to its single shared game flow.
- Added Vocab-style pre-game explanation screens for all Alphabet game modes.
- Alphabet 1 explanation focuses on individual Hangul letters.
- Alphabet 2 explanation focuses on combined letters and syllable blocks.
- Alphabet 3 explanation focuses on complex syllables and word structure.
- Back navigation follows the new hierarchy.
- Existing Alphabet gameplay mechanics are unchanged.

## V8.9.7
- Built from V8.9.6.
- Alphabet pre-game screens now show only the purpose of the stack; gameplay explanations were removed.
- Alphabet 1 and 2 pre-game headings are now two lines: stack name first, selected mode underneath.
- Alphabet 3 retains a single-line Alphabet 3 heading.
- Alphabet 3 purpose changed to: "Learn how letters combine into complex words."
- Existing Start game / Back navigation and all gameplay are unchanged.

## V8.9.8
- Built from V8.9.7.
- Removed the redundant Focus subheading from Alphabet 1 and Alphabet 2 mode-selection screens.
- Alphabet pre-game explanation screens now use a consistent Title -> Subtitle -> Body hierarchy.
- Alphabet 1/2 title is the stack name; subtitle is Reading/Listening or Speaking/Writing.
- Alphabet 2 body is now: "Combine letters and complete syllables."
- Alphabet 3 uses title "Alphabet 3", subtitle "Word Structure", and body "Learn how letters combine into complex words."
- Gameplay and navigation are unchanged.

## V8.9.9
- Built from V8.9.8.
- Updated every Alphabet pre-game explanation screen to match the established Vocab pre-game typography.
- Alphabet stack title is large, bold, dark, and left-aligned.
- Reading/Listening, Speaking/Writing, and Alphabet 3's Word Structure subtitle are bold and the same dark color as the title.
- Purpose text is regular-weight gray, matching the explanatory copy used on Vocab pre-game screens.
- Existing Alphabet wording, navigation, and gameplay are unchanged.

## V8.10.0
- Built from the V8.9.9 benchmark.
- Replaced Vocab Stack 3 (050–074) with the new 25-word set.
- Replaced images 050.jpg–074.jpg with the approved new image set.
- Final image assets are 600×600 high-quality JPEGs cropped from detected white-gutter regions.
- Vocab Stacks 1–2 and 4–5, Alphabet, Grammar, navigation, and gameplay are otherwise unchanged.

## V8.10.1
- Built from V8.10.0.
- Changed Vocab navigation to match the Alphabet stack-first flow.
- New flow: Vocab → Vocab Stack 1–5 → Reading/Listening or Speaking/Writing → existing pre-game explanation → game.
- Back from the Vocab mode screen returns to the stack list.
- Back from the Vocab pre-game explanation returns to the selected stack's mode screen.
- Vocab gameplay, words, images, Alphabet, and Grammar are unchanged.

## V8.10.2
- Built from the V8.10.1 benchmark.
- Rebuilt the 10-card Speaking/Writing Grammar deck as Grammar 1.
- Grammar 1 reuses selected Vocab Stack 1 images and target vocabulary.
- Cards use images 000, 002, 003, 004, 005, 012, 013, 017, 018, and 020.
- Each card asks a Korean question and expects a complete Korean sentence using the associated vocabulary.
- Existing Grammar gameplay, question/answer audio, breakdown controls, retry behavior, normalization, speech input, Alphabet, and Vocab gameplay are unchanged.

## V8.10.3
- Revised all 10 Grammar 1 prompts, answers, breakdowns, and associated image selection.
- Grammar 1 images: 024, 011, 020, 015, 017, 018, 005, 003, 009, 002.
- Questions and answers use more natural conversational Korean while reinforcing the associated Vocab Stack 1 words.
- Existing gameplay, Vocab, Alphabet, and image assets are unchanged.

## V8.10.4
- Grammar answers mirror their questions more completely where natural.
- Grammar completion uses the Congratulations-style completion presentation.
- Vocab pre-game screens dynamically show all 25 Korean words with English meanings from words.js.

## V8.10.5
- Moved Vocab pre-game Start game / Back controls above the 25-word reference table.
- Replaced 056.jpg (다시) with the approved game-restart image.
- Replaced 059.jpg (보통) with the approved morning-coffee routine image.
- Replaced Vocab Stack 4 with finalized vocabulary 075–099 and its approved 25-image set.
- Grammar Stack 1 completion now mirrors the Vocab completion design with star badge, 10/10 score, Restart Stack, and Back to Grammar.


## V8.10.6
- Renamed all Vocab image assets and `words.js` references to the explicit `V000.jpg`–`V124.jpg` namespace.
- Added dedicated Grammar Stack 1 images `G000.jpg`–`G009.jpg`, each exported as a 600×600 JPEG from the approved 5×2 rough-draft image set.
- Replaced Grammar Stack 1 content with the 10 new grammar-function sentences and sentence/grammar breakdown data.
- Overhauled Grammar Reading/Listening to mirror Vocab memory gameplay: sentence + Korean audio for 2 seconds, level-based blank interval, then four-image selection.
- Overhauled Grammar Speaking/Writing to mirror Vocab memory gameplay: image for 2 seconds, level-based blank interval, then full-sentence Korean input by typing or speech.
- Grammar uses 10 randomized unique cards per successful run; correct cards leave the pool and any incorrect answer ends the run and requires Restart Stack.
- Incorrect Reading/Listening shows red/green image feedback plus `Breakdown sentence`; incorrect Speaking/Writing shows the correct sentence plus `Breakdown answer`.
- Grammar completion remains the 10/10 Congratulations screen.
- Visible footer updated to V8.10.6.


## V9.1.0
- Grammar Reading/Listening sentence presentation is now synchronized to Korean speech playback: the sentence remains visible until TTS finishes.
- The level-based black memory interval begins only after speech completion (Level 1 = 1 second through Level 10 = 10 seconds).
- Grammar Speaking/Writing retains the 2-second image presentation followed by the level-based memory interval.
- Includes a safety fallback for browsers that fail to emit a speech-completion event.
- Visible footer updated to V9.1.0.


## V9.1.0
Grammar Stack 2: G010–G019, 10 new sentence cards. Both Grammar modes support stack selection. Reading/Listening includes unlimited Hear sentence replay after image choices appear, without showing written Korean.


## V9.2.1
Added Grammar Stack 4 (G030–G039) with ten new Korean sentences, English translations, grammar breakdowns and 600×600 JPG images. Both Grammar modes support the new stack. All existing retry, replay, multiline input and error highlighting features are retained.

## V9.3.0 — Grammar Stack 5
Added G040–G049 with ten full Korean sentences, English meanings, grammatical breakdowns and dedicated 600×600 JPEG image cues. Both Grammar game modes include Stack 5. Existing Vocab, Alphabet, and Grammar Stack 1–4 gameplay and missed-card-first restart rules are preserved.


## V9.4.0 — Grammar Stack 6
- Added G050–G059, with the supplied sentences and English translations, sentence-specific grammar breakdowns, and the approved revised image set.
- Added Stack 6 to both Grammar modes and updated the footer.
- Corrected the Grammar completion message to display the actual completed stack number instead of always displaying Stack 1.
- Retained all existing cards, image assets, gameplay rules and Vocab/Alphabet functionality.
- For GitHub Pages, upload the files inside App-Files and Images to the same repository directory as index.html, as in previous releases.


## V9.4.1 — Korean ending equivalence
- Accepts standard -고요 and colloquial -구요 as equivalent in Grammar and Vocab typed or transcribed answers, including -더라고요/-더라구요 and -려고요/-려구요. The rule applies to endings, not arbitrary 구/고 substitutions.
- Grammar error highlighting uses the same ending equivalence while preserving the original submitted text. Standalone 좀/조금 also no longer receive false highlights when another error is present.
- Missing, extra, or incorrect content still fails validation; for G054, omitting 음식도 remains incorrect.
- Standard Korean spelling, all 185 images, sentence data, Vocab and Alphabet data, and gameplay remain unchanged.
- Visible footer updated to V9.4.1.
