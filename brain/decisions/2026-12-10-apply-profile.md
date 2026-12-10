# Decision: «ملفي» + copy buttons + job statuses (2026-12-10)
- She said applying takes too long and tires her; she picked (card) "ملفي + جهّزي التقديم". Built on PR #25's «جهزي تقديمي».
- apply.js: header 👤 button opens a profile form (name AR/EN, phone, email, city, LinkedIn, GitHub, CV link, degree, grad date,
  summary, skills, projects, certs (exams passed only), courses, experience, languages). Saved in config key "profile" (RLS, never in the repo).
  Each field has 📋 نسخ for filling job forms.
- «جهزي تقديمي» sends the profile as body.profile to `cat` (3000 chars, 1200 on the small retry); kept for that chat until 🆕 new chat.
  chat.ts: profile is the ONLY source of facts about her; each ready text goes in its own ``` block.
- Every ``` block in Dobby's replies gets a 📋 نسخ button (setReply → addCopy).
- Job cards: statuses read ما قدّمت / أجهّز / قدّمت ✓ (same 0/1/2); tapping «جهزي تقديمي» moves 0 → 1; 2 shows "بالتوفيق" toast.
- Check: stubbed Playwright 12/12 (profile load/save/copy, profile sent, copy buttons, status, new chat clears, EN). Real Groq not run from here.
- Never submits applications for her; she pastes and sends herself.
