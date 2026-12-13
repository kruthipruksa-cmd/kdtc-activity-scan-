# SCANIX EXAM V2.0 (pilot)
Free static web app; no API keys, paid AI, external libraries, or server database.
Expected Pages URL: https://kruthipruksa-cmd.github.io/kdtc-activity-scan-/scanix-exam/
If Pages is not enabled: repository Settings > Pages > Deploy from a branch > main > /docs.
## Use
1. Create an exam with 5–100 questions, 2–5 choices, an answer key, and uniform points per question.
2. Print the generated A4 answer sheet at actual size. Keep all four marks visible; the upper-left marker is larger.
3. Enter student ID, take or select an image, and check the detected four corners. Manual corner selection is available.
4. Read answers and compare ALL answers with the physical sheet, especially blanks, double marks and low-confidence marks. Confirm before saving.
5. Export CSV to Excel/Google Sheets or back up JSON. Restore from Reports, even with no exams.
## Privacy and limits
Only code is stored on GitHub. Images are processed in browser memory; grades, keys and identifiers use localStorage on the device, not GitHub. Data is not encrypted or isolated from other trusted apps on the same origin; use a private device and avoid real student data during pilot testing. Do not upload backups to the public repository. Separate repository/origin and authenticated storage recommended for institutional rollout. Clearing browser storage may erase records; make backups.
V2 adds local CSV/TSV roster import, ungraded student selection, continuous rear-camera preview with two-frame stable auto capture, manual capture fallback, pass threshold, score distribution, corrected point-biserial and KR-20, and item analysis CSV. Manual review and confirmation are required before saving every student. No QR identification, cloud sync, multi-user login, or per-question weights yet. It only supports its own printable sheet; ensure the exam/template selected is correct. Synthetic tests passed 12 combinations (5/30/50/100 questions × 2/4/5 choices) including blank and double marks; real camera, print quality, device/browser and actual deployment still require testing before official grading.

## V2.0 deployment and offline use
- Open the Pages URL over HTTPS in Safari or Chrome. Allow camera access. Use Add to Home Screen / install when supported by the browser. After the first successful online load and service worker installation, the app shell can load offline. Browser storage and service-worker caching are subject to device limits; offline and installation must be verified on real devices.
- The original localStorage key and V1 exam/result schema remain compatible. Rosters are optional. CSV is UTF-8 with two columns: student ID, name; leading zeroes are preserved. Import replaces only the selected exam's roster, not existing grades. V1 cannot show V2 roster metadata.
- Camera auto capture waits for a student ID and two matching detections. It pauses with an image pending review. Stop camera when leaving scan or backgrounding the page. Compare all answers with the physical sheet; automatic capture does not imply correct recognition. The selected template is not yet automatically verified.
- KR-20 uses population variance of unweighted number correct; corrected point-biserial compares item correctness to remaining items. Undefined statistics display a dash. Pass percentage uses proportion correct; the pass threshold is a temporary report setting.
- Tests: JavaScript syntax, CSV quoted commas/leading zeros, TSV, duplicate rejection, item statistics on synthetic records. V1 synthetic OMR test was 555/555 responses. Real camera, print, end-to-end browser and deployed Pages checks still needed.
