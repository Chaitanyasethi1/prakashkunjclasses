# Prakash Kunj Education Institute — Progress Log

Last updated: 2026-12-29

## Status by Phase
- **Phase 1 — Design system, Home page (3D removed for zero lag):** **DONE**
- **Add-On Spec — Banner carousel, All Courses mega menu, Popup, Prakash Sahayak chatbot, Footer, Write to Us & 3-step Registration:** **DONE — awaiting user approval for Phase 2 & external Firebase/Resend setup**
- **Phase 2 — Remaining public pages, enquiries, SEO:** Not started
- **Phase 3 — Schema, RLS, authentication, approvals:** Not started
- **Phase 4 — Admin portal:** Not started
- **Phase 5 — Teacher portal, attendance, offline students:** Not started
- **Phase 6 — Homework, marks, syllabus, materials, student portal:** Not started
- **Phase 7 — Live classes, notifications, PWA, fees:** Not started
- **Phase 8 — Hardening, full testing, deployment:** Not started

## Decisions & Changes Logged
- **2026-12-31 — Admin Login Provisioning, Full Live Teacher/Student Portals, Website CMS:**
  - Added `provisionAuthUserWithoutLogout()` in `src/lib/firebase/client.ts` using a secondary named Firebase App (`pk-provisioning`) so Admin creates **real Firebase Auth logins** for Students & Teachers without logging out!
  - Upgraded `/admin` (`AdminDashboard.tsx`):
    - **Approve & Create Login** modal on `Registrations` (`PKR-...`) → creates Firebase Auth user + `users/{uid}` + `students/{ID}` + `audit_logs` + printable/copy/WhatsApp **Credentials Slip**.
    - **Users & Teachers** tab → create Teacher logins (`/teacher/login`) and direct Offline Student IDs (`/offline-portal`).
    - **Banners & Site CMS** tab → live editors saved straight to Firestore (`settings/admission_test`, `settings/banners`, `settings/announcement`).
  - Wired `BannerCarousel.tsx`, `AnnouncementPopup.tsx`, and `BookYourTestSection.tsx` to read live Firestore settings with zero-flicker static fallbacks.
  - Upgraded `/teacher` (`TeacherPortal.tsx`) with live Attendance (`Mark All Present`), Homework, Live Class links (`Meet`/`Zoom`), and quick Offline Student slip.
  - Upgraded `/student` (`StudentPortal.tsx`) with live Class Join link, Attendance history, Homework list, and Change Password (`updatePassword`).
  - Expanded `firestore.rules` with RBAC for `teachers`, `attendance`, `homework`, `live_sessions`, `notices`, and `settings/{admission_test,banners,announcement,site_info}`.
  - **2026-12-31 — Separated Role Login Portals (Security Hardening):**
  - Removed the shared `Student | Teacher | Admin` toggle from public `/login` (`LoginForm.tsx` deleted) per owner security feedback.
  - Created `RoleLoginForm.tsx` enforcing strict role validation against Firestore `users/{uid}` (immediately signs out wrong roles) + 5-attempt 60s lockout cooldown.
  - Dedicated login URLs (all `noindex`, staff URLs omitted from public navbar/footer):
    - `/login` — Online Student Sign In only
    - `/offline-portal` — Offline Student ID Sign In only
    - `/teacher/login` — Teacher Sign In only
    - `/admin/login` — Dedicated Private Admin Console Sign In (no public link!)
  - Admin credentials are never hardcoded in source control; owner creates the account in Firebase Auth + matching `users/{uid}` doc (`role: "admin"`, `status: "active"`).
  - **2026-12-30 — Live Admin Dashboard (`/admin`) + RBAC `firestore.rules` + `/teacher` & `/student` shells:**
  - Verified live Firestore `(default)` database exists in project `prakash-kunj`.
  - Upgraded `firestore.rules` with RBAC helper functions (`isAdmin`, `isTeacher`, reading `users/{uid}.role` & `status == 'active'`). Public stays create-only on `enquiries`, `registrations`, `test_bookings`, `test_booking_keys`; **only Admin** can read/update/delete submissions, manage `settings/*`, and write `audit_logs`.
  - Built `src/lib/firebase/roles.ts` and upgraded `LoginForm.tsx` to route active users automatically to `/admin`, `/teacher`, or `/student` (showing exact one-time `users/{uid}` setup instructions if an Auth account exists without a role doc yet).
  - Built `AdminDashboard.tsx` (`/admin`, `noindex`) with 5 real-data tabs: Overview counts, Registrations (`PKR-...` Approve → auto-creates `students/{ID}` + `audit_logs`, Reject, WhatsApp), Admission Test Bookings (`PKT-...` filter + **Export CSV** + status updates), Enquiries (`PK-...` status + WhatsApp), and live **Settings** (`settings/admission_test` — toggle Book Your Test on/off, price ribbon, test dates).
  - Wired `BookYourTestSection.tsx` to read live `settings/admission_test` from Firestore on mount.
  - Added clean role portal pages `/teacher` and `/student` (`noindex`).
  - Removed all `NotebookDateBox` (`PG. / LOC.`) and `TapeStrip` notebook gimmicks across auth & home pages per owner feedback.
  - **2026-12-29 — Book Your Test Section Added & Verified:**
  - Added `BookYourTestSection.tsx` at the top of the home page (directly under Header, above `BannerCarousel`).
  - Left panel: `"Admission Test 2027"` tag, `"Apna level jaano. Book Your Test"` `<h1>`, notebook chips (`Class VI–XII`, `Online & Offline`, `Maths / Science / Accounts`), zero scholarship percentages or fake counts.
  - Right form: price ribbon (`₹299` struck through, `₹0 (FREE)`), student name, 10-digit mobile, class group (`VI–VIII`, `IX–X`, `XI–XII Science`, `XI–XII Commerce`), Online/Offline mode, 6-digit pincode, parent consent + Terms link, `"Book Free Test"` disabled until valid.
  - Mobile order: form first, compact left panel below.
  - Header button `"Book Your Test"` smoothly scrolls to `/#book-your-test`. `AnnouncementPopup` blocked while filling via `window.__pkFillingTestForm` + active input check.
  - Backend `/api/test-bookings` validates with Zod, rate-limits, checks honeypot, blocks duplicate `name + mobile` bookings (`HTTP 409` via atomic `test_booking_keys/{sha256}` doc + local process fallback), saves to `test_bookings`, emails `pankumar185@gmail.com` via Resend, returns booking ref `PKT-...`.
  - Admin controls: `ADMISSION_TEST_CONFIG` (`enabled`, `originalPrice`, `finalPrice`, `testDates`) + Firestore `settings/admission_test` public-read config + secret-gated `/api/admin/test-bookings` (`HTTP 401` without `ADMIN_API_SECRET`) ready for Phase 4 Admin UI/CSV export.
  - **Add-On Spec Implemented & Visually Verified:**
  - Saved `docs/ADDON-SPEC.md`.
  - Replaced static hero with full-width `BannerCarousel.tsx` (5 starter slides, separate desktop & mobile artwork, real HTML text, 5s auto-advance, pause on hover/touch, swipe, arrows, dots, `ArrowLeft`/`ArrowRight` keyboard nav). Added custom 16:9 deep-navy gouache artwork (`public/images/banner-classes-wide.jpg`) for Slide 3 and chalkboard-green artwork (`public/images/banner-science-wide.jpg`) for Slide 2; mobile layout cleanly frames artwork above the reading panel so faces are never obscured.
  - Upgraded `Header.tsx` with two-column `"All Courses"` mega menu (hover delay, click, Escape keyboard close, mobile tap accordion).
  - Added `AnnouncementPopup.tsx` (8s delay, once/session, off by default, skipped on portals & focused inputs).
  - Added rule-based `PrakashSahayak.tsx` chatbot (original inline SVG robot mascot, 15s one-time greeting, 10 preset topics, keyword match, honest unknown answers for timings/fees, clears mobile sticky bar).
  - Added `WriteToUsForm.tsx` (`/api/enquiries`) and 3-step `RegistrationForm.tsx` (`/api/registrations`) with Zod validation (10-digit Indian mobile, optional email, length limits, honeypot, IP rate limit, consent, ref codes `PK-`/`PKR-`).
  - Rebuilt `Footer.tsx` as exact 4 columns (logo/desc + PWA `Install as app`, Explore, Support, Contact; zero App Store/Play Store buttons, zero dead social icons, dynamic year, clearance for `Prakash Sahayak`).
  - Added create-only `firestore.rules` for `enquiries` and `registrations`. Removed unused `NotebookHero.tsx`. Switched `RegistrationForm.tsx` to `useWatch` for 0 ESLint warnings.
  - **Checks run and passed:** `npx tsc --noEmit` (exit 0), `npm run lint` (0 errors, 0 warnings), `npm run build` (21/21 routes built), headless Chrome screenshots across `360px`, `768px`, and `1440px` (`overflow: false`, `brokenImgs: 0`, `errors: 0`), `ArrowRight` carousel keyboard check passed.
  - **Honest External Service Status:** `/api/enquiries` and `/api/registrations` return `HTTP 400` on invalid/empty input and `HTTP 200` with `refCode` on valid input, reporting `saved: false` (`Firestore HTTP 404` — `(default)` database not yet created/rules deployed in `prakash-kunj`) and `emailStatus: "not_configured"` (`RESEND_API_KEY` and verified `RESEND_FROM_EMAIL` domain not yet added).
- **2026-12-29 — Single-row Header:** Removed the top bar above the masthead at owner's request; `Offline Student Portal`, `Sign In`, and `Sign Up` now sit neatly inline beside the `हिन्दी` toggle on desktop (and inside the drawer on mobile).
- **2026-12-29 — Backend switched to Firebase (`prakash-kunj`):** Owner provided Firebase web config (`projectId: prakash-kunj`). Installed `firebase` SDK, stored config in gitignored `.env.local`, updated `.env.example`, and created guarded `src/lib/firebase/client.ts` (`auth`, `db`, `storage`, and opt-in public-only `initPublicAnalytics` kept off in student/teacher/admin portals). Phase 3 will use Firebase Auth + Firestore + Storage + Security Rules.
- **2026-12-29 — Official Logo & Harmonized Palette:** Owner uploaded official *PrakashKunj Classes* logo (`public/images/prakash-kunj-logo.jpg`). Created crisp transparent icon-only PNG mark (`public/images/prakash-kunj-mark.png`) with the tiny bottom text cropped out for Header & auth pages (zero duplicate text, zero box edge); full logo remains in Footer white badge. Harmonized tokens: Deep Navy `#061B3A`, Cobalt Blue `#0052A3`, Sky Ribbon Blue `#0078D7`, Paper `#FBF7EC`, Chalkboard `#1F4D3A`, Red Pen `#D64533`, Marigold `#FFB000`.
- **2026-12-29 — 3D Intro & WebGL Removed for Zero Lag:** Per owner's request, removed `IntroGate`, `NotebookIntro3D`, `HeroNotebookAccent3D`, and uninstalled `three`, `@react-three/fiber`, `@types/three`. Hero now displays the instant-loading painterly `dawn-notebook-still.jpg` illustration inside the taped notebook frame.
- **Note for Owner:** Logo reads *"Class 6–12 | Foundation | CUET | Govt. Exams"*. Confirm whether Foundation, CUET, and Govt. Exams batches should be added to the public course pages in Phase 2.

## Phase 1 Deliverables & Verified Test Results
- Saved Master Spec verbatim to `docs/SPEC.md`, plan to `docs/PLAN.md`, progress log to `docs/PROGRESS.md`, and `.env.example`.
- Exact Master Spec Section 4 tokens applied in `src/app/globals.css`: Ink `#13235A`, Marigold `#FFB000`, Red pen `#D64533`, Chalkboard `#1F4D3A`, Paper `#FBF7EC`; `Fraunces`, `Inter`, `Noto Sans Devanagari`.
- Header includes **Offline Student Portal**, **Sign In**, **Sign Up**, Courses index dropdown, EN/HI toggle; mobile sticky bar has Call, WhatsApp, Directions.
- 3D dawn notebook intro (`NotebookIntro3D.tsx` + `IntroGate.tsx`): wall-clock synced (`performance.now()`), continuous `CatmullRomCurve3` glide, fluttering pages, painted dawn sky, Skip button, once per session, static fallback (`dawn-notebook-still.jpg`), headline/Call never wait for 3D.
- Subtle persistent 3D Hero notebook element (`HeroNotebookAccent3D.tsx`) reacts to pointer & scroll.
- **Lazy-loaded 3D bundle size measured from `.next/static/chunks`:** `913.1 KB raw` / `238.6 KB gzip` (under 1.5 MB target!).
- Full 12-section Home page built in exact Master Spec Section 6 order with zero glassmorphism, zero purple/blue gradients, zero floating chips, zero rows of 3 identical cards, zero emoji, zero icons in circles.
- **Checks run and passed:**
  - `npx tsc --noEmit` — exit 0
  - `npm run lint` — exit 0 (0 errors, 0 warnings)
  - `npm run build` — 19/19 static routes generated cleanly
  - Route HTTP status check — 15/15 routes return `200`, missing route returns `404`
  - Viewport overflow & console error check (production `next start`):
    - `360×800`: `sw=360`, `overflow=false`, `brokenImgs=0`, `errors=0`
    - `390×844`: `sw=390`, `overflow=false`, `brokenImgs=0`, `errors=0`
    - `768×1024`: `sw=768`, `overflow=false`, `brokenImgs=0`, `errors=0`
    - `1440×900`: `sw=1440`, `overflow=false`, `brokenImgs=0`, `errors=0`

## Open Questions for Owner (Pankaj Kumar)
1. **Class XI–XII Science subjects:** Confirm active subjects among Physics, Chemistry, Biology (and Core vs Applied Maths).
2. **Batch timings & fee structure:** Exact timings/days per class group, and whether fee status is visible to students by default.
3. **Demo wording:** Keep `"Book Demo"` or enable `"Free Demo"` (`SITE_CONFIG.features.showFreeDemo`).
4. **How we teach (chalkboard section):** Confirm or revise the 5 draft steps.
5. **Real photos & results:** Provide authentic classroom/teacher photos and verified student results (with written parental consent) before enabling Gallery/Results.
6. **Exam countdown dates:** Provide target CBSE/school exam dates for the Study Corner countdown.
7. **Phase 3 credentials:** Confirm production domain name, separate dev & prod Supabase projects, Sentry DSN, and Vercel account.
8. **Legal review:** Have a qualified professional review Privacy Policy (India DPDP rules for children's data) and Terms before launch.
