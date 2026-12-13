# B7 — University Academic Registry & Curriculum Regulation NLP Advisor

## 1. Project overview
This project is a browser-based Natural Language Processing (NLP) and expert-system prototype for the B7 case study in COM 316. It accepts student questions about unit registration, prerequisites, special and supplementary examinations, retakes, academic leave, credit transfer, progression, fees, deadlines, deferment, graduation and appeals.

The application is built with client-side ES6 JavaScript and A-Frame. It does not call an external NLP API.

## 2. Files
- `index.html` — user interface, interactive A-Frame kiosk and explainability HUD.
- `NLPEngine.js` — tokenization, normalization, lightweight stemming, intent detection, course-code/GPA/mark extraction and feature generation.
- `InferenceEngine.js` — backward-goal evaluation, rule matching, conflict resolution and fired-rule trace.
- `kb.json` — declarative knowledge base containing 26 IF–THEN rules with certainty factors.

## 3. NLP pipeline
1. **Input:** student enters a natural-language question.
2. **Tokenization:** regular expressions split the text into words and numeric tokens.
3. **Normalization:** text is lowercased and common inflection variants are normalized using a small stem map.
4. **Stop-word filtering:** common English/Kiswahili function words are removed from content tokens.
5. **Intent detection:** keyword/phrase chunks are compared with a domain phrase lexicon.
6. **Entity extraction:** regular expressions identify course codes (e.g. COM 316), GPA values, marks and semester/year references.
7. **Feature extraction:** the engine identifies possible reasons, institutions, failed attempts and negation cues.
8. **Inference:** the facts are matched against declarative rules.
9. **Explanation/visualization:** the primary decision, certainty factor, tokens and all fired rules are displayed; A-Frame kiosk nodes change state.

## 4. Knowledge-base and inference design
Each rule has an ID, topic, IF conditions, THEN action/message, certainty factor and explanatory clause label. The inference engine evaluates all matching rules. Conflict resolution first prefers the rule with the greatest number of conditions (highest specificity); ties are resolved using the larger certainty factor. The complete fired-rule list is retained for explainability.

The engine uses a goal-oriented evaluation: it attempts to establish a decision for the detected intent by checking which rule conditions can be satisfied by extracted facts. This is a compact backward-goal demonstration; a production implementation could add explicit sub-goal trees for prerequisite verification and handbook clause retrieval.

## 5. Important policy limitation
The project specification asks for explanations citing exact handbook clauses. No current Karatina University academic handbook or curriculum document was provided with the assignment file. Therefore the rules in `kb.json` are clearly marked as demonstration rules, and their clause labels are not represented as official handbook citations. Do not submit these as verified university policy. To complete this requirement accurately, the group must obtain the current handbook, extract the relevant clauses, and replace the demonstration messages/thresholds with verified policy text and page/section references.

The example prerequisite query can detect COM 316 and COM 215, but this prototype does not know the official prerequisite relationship until it is entered in the knowledge base from the approved curriculum.

## 6. Running the application
Because browsers may block `fetch()` when an HTML file is opened directly, run it using a local server:
- Open the project folder in VS Code.
- Install/use the Live Server extension.
- Right-click `index.html` and choose **Open with Live Server**.
- Alternatively, from the folder run `python -m http.server 8000`, then open `http://localhost:8000`.

An internet connection is required to load the A-Frame library from its CDN.

## 7. Suggested test cases
| No. | Input | Expected behaviour |
|---|---|---|
| 1 | Can I register for COM 316? | Registration intent; course code extracted; asks/notes prerequisite check |
| 2 | I missed my exam because I was sick. Can I do a special exam? | Special-exam intent; reason detected; application review rule |
| 3 | I want a supplementary exam | Supplementary-exam guidance |
| 4 | I failed and need to retake COM 215 | Retake intent; course and failed-attempt feature |
| 5 | How do I apply for academic leave? | Academic-leave intent; asks for reason |
| 6 | I want to transfer credits from another university | Credit-transfer intent; institution assessment |
| 7 | My GPA is 1.8; can I progress? | GPA and progression features; demo low-GPA review rule |
| 8 | When is the registration deadline? | Deadline intent; directs user to current academic calendar |
| 9 | What are the graduation clearance requirements? | Graduation intent; audit guidance |
| 10 | I want to appeal my examination result | Appeal intent; formal appeal guidance |

## 8. Known limitations and future improvements
- Intent detection is keyword-based, not a trained syntactic dependency parser.
- Stemming is a small hand-built normalization map, not a full English/Kiswahili morphological analyzer.
- Negation is detected as a feature but does not yet scope every phrase or reverse every extracted fact.
- Course codes and numeric entities are extracted, but curriculum relationships must be populated from official curriculum data.
- The prototype does not store personal student records or authenticate users.
- A production system should include a full prerequisite graph, handbook clause index, richer bilingual/Sheng lexicon, explicit sub-goal explanations, accessibility checks and security review.

## 9. Viva preparation
Be ready to explain:
- Why tokenization and normalization are performed before intent classification.
- How the course-code regex identifies codes such as COM 316.
- How a rule's IF conditions are compared with extracted facts.
- Why specificity is used to resolve overlapping rules, with certainty factor as a tie-breaker.
- How the fired-rule trace supports explainable AI.
- Why official handbook text is required before the system can make authoritative eligibility decisions.

## 10. Group work allocation suggestion
For a four-person team:
1. Member 1 — NLP pipeline and test cases.
2. Member 2 — knowledge-base research and verified policy rules.
3. Member 3 — inference engine and explanation logic.
4. Member 4 — A-Frame interface, integration and documentation.
All members should understand the complete system because the viva is individual.
