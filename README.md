# PlainRx

Medical jargon → plain English, with the reading grade before and after.

**Live:** https://numeric-ravishing-process-bogged.artifacts.sant.ai · **On Santai:** https://hub.sant.ai/projects/plainrx

**Problem:** most discharge notes, lab results, medicine labels and consent forms read at grade 12–16. The AMA and NIH recommend grade 6–8 for patient materials. About 1 in 3 US adults has basic or below-basic health literacy.

**What it does**
- Swaps about 490 medical terms, phrases and dosing short forms (b.i.d., PRN, NPO…) for everyday words. Lab test names keep their name plus a short meaning, e.g. "A1C (3-month blood sugar average)", so you can still match your report.
- Splits long sentences at semicolons and joining words, then tidies grammar ("the patient was" → "you were", a/an).
- Scores both versions with the Flesch-Kincaid grade, Reading Ease, words per sentence and % long words, all computed in code. An animated ruler shows the drop against the grade 6–8 goal.
- Tap any changed word to see the original. "Show what changed" flips the whole text back and forth.
- Read aloud, bigger text, copy.
- Lists a few questions to ask your care team about words that are still hard.
- Share: a result card image made in the browser ("College → 5th grade"), or a link that holds the text.

**Sample results:** discharge note 13.1 → 5.4 · medicine label 12.0 → 6.0 · lab results 12.6 → 5.5 · consent form 16.0 → 7.6.

**Limits:** rule-based, so it can miss context and grammar may be rough after a split. Does not check medical facts. Not medical advice.

**Privacy and credits:** a single static page. No AI calls, no server, no tracking, so it uses 0 Santai credits per use. The only outside request is the Google Fonts stylesheet.

**Tests:** `node test/run.mjs` rewrites the samples and `test/corpus.txt`. Compare with `test/expected.txt`.

Built for Santai Hack Week #1.
