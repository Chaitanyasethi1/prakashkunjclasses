# PRAKASH KUNJ EDUCATION INSTITUTE: PRODUCTION MASTER SPEC

This is the single source of truth and replaces all earlier prompts.

## 0. Your role and working rules
Act as a principal engineer, product designer and QA lead. Build a production system, not a demo.
1. Read this whole file first. Save it as `docs/SPEC.md`. Create `docs/PLAN.md` (tasks per phase) and `docs/PROGRESS.md`; keep both updated.
2. Build one phase at a time (section 14). Finish, test, report, then wait for approval.
3. No placeholder buttons, fake data, "coming soon" or TODOs in finished features.
4. Never say something works unless you ran it. Show test output and screenshots.
5. If information is missing, list the question and make it a config or admin setting. Do not invent it.

## 1. Business facts
- Prakash Kunj Education Institute; contact: Pankaj Kumar
- Phone: +91 7011262841. Phone/WhatsApp: +91 8826539653
- Email: pankumar185@gmail.com
- C-185, Avantika, Rohini Sector-1, Delhi 110085
- Class VI–VIII: all subjects. IX–X: Maths, Science. XI–XII: Maths, Science, Accounts (owner to confirm)
- Home tuition available

## 2. Goals
Parents find the institute and enquire in under 30 seconds. Students see everything about their studies in one place. A teacher finishes daily work (attendance, homework) on a phone in under 2 minutes. The owner controls the whole institute without a developer.

## 3. Stack
Next.js App Router, TypeScript strict, Tailwind, React Three Fiber, Framer Motion, Supabase (Auth, Postgres, RLS, Storage, Realtime), Zod, React Hook Form, Vitest, Playwright, Sentry, Vercel. SQL migrations in repo. Separate development and production projects. `.env.example` included; service role key only on the server.

## 4. Design direction: "a well-loved Indian school notebook"
- Ink blue #13235A, marigold #FFB000, red pen #D64533, chalkboard #1F4D3A, paper #FBF7EC.
- Fraunces headings, Inter body, Noto Sans Devanagari Hindi.
- Ruled and graph paper, red margin line, tape, sticky notes, teacher's ticks and circles, one chalkboard section. Original SVG illustrations.
- Asymmetric editorial layouts; each section looks different.
- Forbidden: glassmorphism, purple/blue gradients, floating chips, rows of three identical cards, emoji, icons in circles, centred text everywhere, vague slogans.
- Portals are calm and functional: same colours and type, little decoration, fast, readable tables that become cards on phones.

## 5. 3D intro
Dawn clouds and a stack of books; sun rises, notebook opens, maths symbols lift off, camera enters the page which becomes the hero. Max 3 s, Skip button, once per session. Lazy loaded, under 1.5 MB, static fallback for low-end devices and reduced motion. Headline and buttons never wait for it.

## 6. Public website
Pages: Home, Class VI–VIII, IX–X, XI–XII, Home Tuition, About, Study Corner, Gallery, Results, Contact, Privacy, Terms, 404.
Home order: intro/hero, course finder, three class sections, subject explorer, how we teach, home tuition, portal preview (real screenshots), teacher, study corner, FAQ, map, closing call.
Header: Sign In, Sign Up, Offline Student Portal. Mobile sticky bar: Call, WhatsApp, Directions.
Study Corner: percentage calculator, study planner, exam countdown, class quizzes (original, verified answers), formula sheets.
Syllabus: from current official CBSE/NCERT documents, with source link.
Enquiry form: saves to database, shows in admin, offers WhatsApp with pre-filled text. Spam protection.
English/Hindi for the public site and student portal.
Results and Gallery stay hidden until the admin adds real content with consent.

## 7. Roles and permissions
| Action | Student | Teacher | Admin |
|---|---|---|---|
| View own records | yes | yes | all |
| View other students | no | own batches | all |
| Attendance, homework, marks, syllabus | read own | own batches | all |
| Add offline student | no | own batches | yes |
| Manage teachers, batches, fees, settings | no | no | yes |
| Approve accounts | no | no | yes |
Enforce in Postgres RLS and server code, never only in the UI.

## 8. Authentication
- Online student sign up: name, class, subjects, school, parent name, parent phone, parental consent. Status: pending, active, rejected, deactivated.
- Teachers are invited by admin. First admin created by a one-time seed script.
- Offline students: added by teacher/admin; system issues Student ID and random temporary password on a printable slip; forced change at first login. Bulk CSV import with preview and duplicate detection.
- Sign in with email or Student ID. Rate limiting, lockout after repeated failures, session expiry, logout everywhere, logged password resets.
- Online and offline are a `mode` field on one student record, so no duplicate systems. "Offline Student Portal" opens Student ID sign in.

## 9. Database (with foreign keys, constraints, indexes, soft delete, timestamps)
profiles, students, teachers, academic_sessions, subjects, batches, batch_teachers, enrollments, class_schedules, class_sessions, attendance, homework, submissions, tests, marks, syllabus_chapters, batch_progress, materials, notices, notifications, fee_plans, fee_entries, enquiries, settings, audit_logs.

## 10. Portal features
**Student:** today view (next class, pending homework, new notices); weekly timetable; Join class; homework with photo upload, status and feedback; marks, subject trend and teacher remarks (no public ranking); attendance calendar; syllabus progress; notes; notifications; fee status (admin toggle); profile.

**Teacher:** today's classes; one-screen attendance with "mark all present"; homework create, attach, review, return; tests and marks grid with max-marks validation, draft then publish, CSV import; syllabus tick-off; materials; batch notices; reschedule or cancel class; student profile; add offline student.

**Admin:** dashboard with real counts; approvals; students, teachers, batches, subjects; timetable with clash detection; promote students to next session; enquiries with status and follow-up date; manual fee entries and printable receipts; announcements; gallery and results publishing; settings; CSV export; audit log; data deletion requests.

## 11. Live classes and notifications
Teacher adds a Meet or Zoom link per session. Only enrolled students get it, 10 minutes before start; the link is not sent to others at all. Keep a provider interface for later video integration.
Notifications: in-app with unread count and Realtime updates, PWA web push with opt-in, "Share on WhatsApp" button. No claim of automatic WhatsApp sending.

## 12. Edge cases to handle
Student in several batches; batch transfer keeps history; teacher leaves and batch is reassigned; class cancelled; late submission; absent in test is not zero; duplicate phone for siblings; wrong file type or large upload; slow or lost network (keep form input, safe retry, no double submit); empty, loading and error state on every screen; all times in Asia/Kolkata.

## 13. Security, privacy, operations
RLS on every table; private buckets with short-lived signed URLs; server-side validation; security headers; no personal data in logs or URLs; minimum data collection; consent records; privacy policy written for review by the owner, with India's DPDP rules for children's data flagged for professional review. Daily backups and a tested restore guide. Error monitoring. No ads or tracking of students.

## 14. Phases
1. Design system, 3D intro, Home page.
2. Remaining public pages, enquiries, SEO.
3. Schema, RLS, authentication, approvals.
4. Admin: students, teachers, batches, timetable.
5. Teacher portal, attendance, offline students.
6. Homework, marks, syllabus, materials, student portal.
7. Live classes, notifications, PWA, fees.
8. Hardening, full testing, deployment.

## 15. Acceptance tests
- Playwright flows for each role: sign up, approve, assign batch, attendance, homework, submit, review, marks, join class.
- RLS tests: every role tries to read and write data it must not. All attempts fail.
- Screens at 360, 390, 768 and 1440 px with no overflow.
- Lighthouse mobile 90+ (public pages), accessibility 95+, keyboard usable.
- Production build with zero type errors and zero console errors.
- SEO: unique metadata, EducationalOrganization JSON-LD, sitemap, robots, portals set to noindex.

## 16. Handover
README with setup and deployment, one-page guides for student, teacher and admin in simple Hindi-English, backup/restore steps, known limitations, and an honest list of anything unfinished.
