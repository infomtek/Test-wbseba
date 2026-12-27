# নাগরিক পরিষেবা — Project Status

Website: Online পরিষেবা — আপনার পাশে, আপনার সাথে

## Websites

Production:
https://wbseba.vercel.app

Test:
https://test-wbseba.vercel.app

## Current Versions

Production: 2.3 LIVE

Test: 2.5 Development

## GitHub Repositories

Production:
https://github.com/infomtek/wbseba

Test:
https://github.com/infomtek/Test-wbseba

## Backup

Branch:
backup-before-search-2.4-cleanup

## Current Working Features

- 50 Service Cards detected
- Unified Search Engine
- Smart Suggestions
- Bengali and English Bank Search
- Bank Modal Live Filtering
- Blue Search Arrow Button
- Keyboard Enter Search
- Voice Search (Chrome/Edge)
- Emergency Search
- GPS and Nearby Search
- District Directory
- Cyber Safety Features
- Floating Action Buttons
- Google Sheets Dynamic Service Cards

## Current JavaScript Files

- unified-search.js
- np-ux-upgrade.js
- np-bank-search.js

Other project files:

- district_skeleton.json

## Scanner Feature Status

- Removed from the WBSEBA web app on 2026-11-02 at the user's request. Camera/Gallery scanning, QR/Barcode decoding, ID-card recognition, the scanner modal/home entry point, and the scanner JavaScript/CSS integration are not included.
- The user plans to build a separate small application for scanning codes and ID cards. That separate application is outside this WBSEBA website change.
- Static checks on 2026-11-02: scanner modal, launcher, library dependency, JavaScript file, styles, and modal close hooks are absent; 129 HTML IDs are unique; relevant JavaScript syntax and diff checks passed. At that time, the separate cyber-safety URL checker and government QR verification link were unaffected; the URL checker was later removed as recorded below. No browser UI test was run for this removal.
- No browser deployment or production change was performed.

## Cyber Safety

- The Cyber Scam Checker and its URL/screenshot scanning code have been removed from the testing site.
- The Cyber Warning modal/audio and cybercrime hotline contacts remain available; the former category and search aliases have been repurposed for Ghatal Municipality voter-list search.
- The duplicate Ghatal camp card/modal has been removed from the Social Protection category.

## Ghatal Municipality Voter Search
- SIR Final Roll – Rev 2 – 2026 Part 129 voter data is stored under `data/ghatal/2026/129.json`.
- All 53 Ghatal SIR 2026 Part numbers and polling-station names are stored in `data/ghatal/2026/parts.json`.
- The Part selector supports multiple selections; only parts with an available JSON file are selectable.
- Uploaded SIR 2026 Part JSON files use `Part_<part>.json`; Parts 128, 129, 130, 148, 149, and 150 are available.
- All Part is the default; searches require four characters and filter name, guardian, or EPIC automatically.
- Searches display every match and highlight matching text; no unfiltered rows are shown for All Part or multiple selected Parts.
- Name matching handles either including or omitting parenthetical name parts; voice input removes only trailing sentence punctuation before searching.
- Clearing a search shows the complete list only when exactly one Part is selected; voice search uses the browser SpeechRecognition API when supported.
- The voter-search input omits the leading search icon and clear-X; users can edit the text directly, and the microphone remains available.
- The compact spreadsheet table abbreviates gender to M/F and the serial header to SL; the serial and name columns stay frozen during horizontal scrolling.
- Search results and the single-Part cleared list use a compact, scrollable spreadsheet-style table; All Part can be unchecked to search only explicitly selected parts.
- Selecting an individual Part closes the Part menu; voter matches are shown only in the table, with no floating suggestion panel covering the rows.
- Additional roll years and parts can be added under `data/ghatal/<year>/<part>.json` and listed in `data/ghatal/manifest.json`.
- Search requires a non-empty, at least four-character query and runs only against the selected local JSON files.
- Empty searches and unavailable files do not show completed lookup results.
- The Ghatal Assembly category has one Ghatal Municipality card. Its modal shows rows tagged `ghatal` in the shared `SERVICES_SHEET_ID` Google Sheet in a vertical list.
- Ghatal sheet rows use the existing `id,category,name,dept,action_link,icon,color` fields. The `service_ration_voter` row opens the existing local-JSON voter search directly and does not need a URL.
- Focused name and speech-normalization regressions are covered by `node --test tests/ghatal-search-utils.test.js`.

## Known Search Problems

1. Typed and Voice Search sometimes give different results.
2. Land Records typed search may not open the existing service.
3. Multilingual aliases are incomplete.
4. Some Bengali voice spelling errors are not recognized.
5. All 50 service cards need indexing.
6. Search suggestion selection needs reliable service actions.
7. Search clear should restore homepage content.
8. Google Sheets services need dynamic search indexing.
9. Duplicate listeners and dropdown conflicts need continued testing.

## Planned Search Upgrade

Unified Smart Search 2.4

- Bengali + English + Mixed Language
- Partial Word Matching
- Typo Matching
- Voice Spelling Correction
- Dynamic Google Sheets Index
- Existing Service Card and Modal Actions
- Government Services First
- Smart Suggestions Dropdown
- Search Arrow and Enter
- Homepage Restore on Clear

## Safety Rules

- Never modify Production directly.
- Test changes before Production release.
- Preserve all existing service cards.
- Preserve working modals and links.
- Preserve Voice, GPS and Emergency systems.
- Never invent government URLs or emergency contacts.
- Never expose API keys or credentials.
- Keep backup branch unchanged.
- Make one safe change at a time.

## Next Task

Verify Gemini project billing is not enabled for paid usage, confirm its active free-tier quotas, and determine whether a free quota alert can be configured for the account owner. Then test the smart search on the Test deployment before considering this feature complete.

## Gemini Smart Search Upgrade — In Progress (2026-11-02)

- The main unified search used deterministic local matching; `CONFIG.aiEnabled` was `false`, so its Gemini fallback was not available.
- The existing `/api/gemini` function had no server-side request counter. A separate legacy voice helper had a 3-per-day Local Storage counter, which is user-editable and is not a global safeguard.
- On the feature branch, the optional no-match AI action is enabled with a limit of 5 attempts per browser per India calendar day. The count is saved before the request, so failed attempts also use the allowance. This browser limit can be reset by clearing browser storage and must not be represented as a secure global cap.
- If browser storage is unavailable, the AI request fails closed rather than running without the browser-level counter.
- The Gemini request is designed to include only the search question and up to 80 existing service-card IDs/titles. The server rejects detected Indian mobile numbers, PAN-like values, Aadhaar-like 12-digit values, and email addresses; API keys remain server-side. The UI discloses that the question and service names go to Google when the user chooses AI help.
- Gemini is constrained to return a short structured answer and up to 3 IDs from the submitted service list. The UI validates those IDs against the existing cards before offering actions; no AI-generated URL is used.
- The user selected ₹0 paid usage and 5 questions per browser per day. The application code cannot guarantee ₹0 if the Google project has paid billing enabled. The Google project's Gemini billing state and provider free-tier quota have not been verified in this work. Provider free-tier limits are project-level and may return a 429 when reached; no durable application-wide usage counter or owner warning has been configured.
- Implementation status: code edits are prepared on `feature/smart-document-contact-assistant` for a Test preview. No functional test or browser verification has been performed for this upgrade. The Google billing state, project-level quota, and owner alert are unverified. The 5-per-day browser counter is bypassable and is not an application-wide spending cap. Do not describe this feature as complete until these limits are addressed and the preview is tested.
