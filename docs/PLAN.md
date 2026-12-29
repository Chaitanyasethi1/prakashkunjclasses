# Prakash Kunj Education Institute — Implementation Plan

Single source of truth: [`docs/SPEC.md`](./SPEC.md).

## Phase 1 — Design system, 3D intro, Home page *(DONE — awaiting approval)*
- [x] Save Master Spec (`docs/SPEC.md`), plan (`docs/PLAN.md`), progress (`docs/PROGRESS.md`), and `.env.example`
- [x] Apply exact notebook design tokens (`#13235A`, `#FFB000`, `#D64533`, `#1F4D3A`, `#FBF7EC`), `Fraunces` + `Inter` + `Noto Sans Devanagari`
- [x] Header with **Sign In**, **Sign Up**, **Offline Student Portal**, Courses index dropdown, EN/HI toggle, Book Demo / Call
- [x] Polish 3D dawn notebook intro (≤ 3 s, Skip, once per session, lazy-loaded, static fallback, wall-clock synced) & subtle persistent 3D Hero desk element
- [x] Measure 3D lazy chunk size (`913.1 KB raw` / `238.6 KB gzip` — under 1.5 MB)
- [x] Full Home page in exact Master Spec order:
  1. Intro / Hero
  2. Course Finder (graph paper)
  3. Three class sections (asymmetric — no identical 3-card row)
  4. Subject Explorer (index tabs + original inline SVG sketches)
  5. How we teach (**one** `#1F4D3A` chalkboard section; marked draft for owner confirmation)
  6. Home Tuition (taped illustration + sticky note)
  7. Portal Preview (honest structural preview until Phases 4–6 live screenshots)
  8. Teacher (Pankaj Kumar — illustrated placeholder until real photo)
  9. Study Corner preview
  10. Parent FAQ (ruled ledger accordion)
  11. Map & Directions
  12. Closing call & full footer
- [x] Eliminate all forbidden patterns (no glassmorphism, purple/blue gradients, floating chips, rows of 3 identical cards, emoji, icons in circles, centered-everywhere layouts, vague slogans)
- [x] Remove console warnings/errors, run `tsc --noEmit`, `eslint`, `next build`, screenshot at `360`, `390`, `768`, and `1440 px` with zero overflow
- [ ] Report & await user approval before Phase 2

## Phase 2 — Remaining public pages, enquiries, SEO
- [ ] Restyle Class VI–VIII, IX–X, XI–XII pages in notebook system with verified CBSE/NCERT chapter lists & official links
- [ ] Restyle Home Tuition, About, Contact in notebook system
- [ ] Build Study Corner (`%` calculator, printable daily planner, config-gated exam countdown, verified class quizzes, verified formula sheets)
- [ ] Build Privacy (DPDP children's data review flag), Terms, custom 404 (`not-found.tsx`)
- [ ] Keep Results & Gallery hidden from navigation until admin adds real content with consent
- [ ] Spam-protected enquiry form (server-validated via Zod, honeypot + rate limit, persists to DB once Phase 3 lands + offers pre-filled WhatsApp)
- [ ] Unique metadata, `EducationalOrganization` JSON-LD, `sitemap.xml`, `robots.txt`, Open Graph image, portal `noindex`

## Phase 3 — Schema, RLS, authentication, approvals
- [ ] Supabase SQL migrations for all 26 tables (`profiles`, `students`, `teachers`, `academic_sessions`, `subjects`, `batches`, `batch_teachers`, `enrollments`, `class_schedules`, `class_sessions`, `attendance`, `homework`, `submissions`, `tests`, `marks`, `syllabus_chapters`, `batch_progress`, `materials`, `notices`, `notifications`, `fee_plans`, `fee_entries`, `enquiries`, `settings`, `audit_logs`, plus deletion requests/consent records)
- [ ] Strict Postgres RLS policies + automated RLS test suite (Vitest)
- [ ] One-time admin seed script
- [ ] Online student sign up (parental consent + pending status)
- [ ] Teacher invite flow & email/Student ID sign in (rate limit, lockout, session expiry, logout everywhere, logged password reset)
- [ ] Admin approval queue & forced password change on first login for offline students

## Phase 4 — Admin: students, teachers, batches, timetable
- [ ] Real-count dashboard, approvals queue, student/teacher/batch/subject CRUD
- [ ] Timetable manager with clash detection (Asia/Kolkata)
- [ ] Academic session promotion preserving history
- [ ] Enquiries CRM (status + follow-up date), settings, announcements, gallery/results publishing, CSV export, audit log, data deletion requests

## Phase 5 — Teacher portal, attendance, offline students
- [ ] Today's classes, reschedule/cancel class
- [ ] One-screen mobile attendance (< 2 min workflow) with "mark all present"
- [ ] Add offline student + printable Student ID/temp password slip
- [ ] Bulk CSV student import with preview & duplicate detection

## Phase 6 — Homework, marks, syllabus, materials, student portal
- [ ] Teacher: homework create/attach/review/return, tests & marks grid (draft→publish, max-marks check, absent≠0, CSV import), syllabus tick-off, materials, batch notices
- [ ] Student portal (EN/HI): today view, weekly timetable, homework photo upload (private bucket + signed URLs), marks trend (no public ranking), attendance calendar, syllabus progress, notes, profile

## Phase 7 — Live classes, notifications, PWA, fees
- [ ] Live class Meet/Zoom links gated strictly to enrolled students 10 min before start (provider interface for future video integration)
- [ ] Realtime in-app notifications + unread badge + opt-in PWA web push + "Share on WhatsApp"
- [ ] Manual fee plans, entries, printable receipts, student fee-status toggle

## Phase 8 — Hardening, full testing, deployment
- [ ] Full Playwright E2E flows across Student, Teacher, Admin roles
- [ ] Full RLS adversarial verification
- [ ] Responsive sweep at `360 / 390 / 768 / 1440 px`
- [ ] Lighthouse mobile 90+ (public), accessibility 95+, security headers, Sentry integration
- [ ] Production build + backup/restore drill + Hindi-English one-page guides + README handover
