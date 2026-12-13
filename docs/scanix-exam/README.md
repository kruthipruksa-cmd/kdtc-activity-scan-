# SCANIX EXAM V1.0 (pilot)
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
This version requires manual student ID, manual photo capture, and review. No QR identification, cloud sync, multi-user login, per-question weights, or live continuous scan yet. It only supports its own printable sheet; ensure the exam/template selected is correct. Synthetic tests passed 12 combinations (5/30/50/100 questions × 2/4/5 choices) including blank and double marks; real camera, print quality, device/browser and actual deployment still require testing before official grading.
