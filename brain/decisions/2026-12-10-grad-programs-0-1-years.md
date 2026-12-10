# Decision: graduate programs from all regions + jobs 0-1 years + "جهزي تقديمي" (2026-12-10)
- Ahlam asked: add ALL graduate development programs from every Saudi region; jobs only 0-1 years; make applying faster.
- Jobs task prompt rewritten (all regions for grad programs, no cap; jobs 0-1 years; direct-page link rule; "التقديم:" line in notes).
  The old project task could not be edited from a thread (new-thread-per-run), so a replacement was created and the old one switched off.
- Safety net in scripts/inbox-upload.mjs: `minYears(sub)` reads the last "·" part of `sub`; new c-jobs items with min > 1 are skipped,
  and each run deletes untouched (status 0) c-jobs rows with min > 1. "1-3 سنوات" passes (min 1); no number = passes.
- Job cards show «جهزي تقديمي»: Dobby gets the job link (auto-fetched) and writes a short cover letter, a "why this role" answer and 3 CV keywords.
  chat.ts allows longer replies for this and forbids invented experience.
