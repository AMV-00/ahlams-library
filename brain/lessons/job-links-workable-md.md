# Lesson: job links must be the human page (2026-12-06)
- The jobs task fetched Workable's machine copy `apply.workable.com/<co>/jobs/view/<ID>.md` and saved that as `url`. On her phone it did not open as the job page (Gmail showed Google's redirect notice, then nothing useful).
- Fix (PR #23): `fixUrl()` in scripts/inbox-upload.mjs drops `.md` on workable.com and unwraps `google.com/url?q=`; every run (also a manual workflow_dispatch with no files) sweeps the `items` table. Run 47662134514 fixed 11 rows.
- The scheduled task's prompt could not be edited from a thread (update_trigger refuses "new thread each run" tasks); the script fix covers the site regardless. Emails from the task may still show `.md` links until the prompt is changed.
