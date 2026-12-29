# ADD-ON SPEC: Banner, mega menu, popup, chatbot, footer and forms

Extends `docs/SPEC.md` (PRAKASH-KUNJ-MASTER-SPEC.md).

Note: Owner requested removal of the 3D intro for zero lag (2026-12-29), so the Home banner carousel sits directly under the header with instant static-image rendering.

## 1. Home banner carousel
- Full width, directly under the header.
- Desktop artwork 1920 × 350 (~5.5:1). Separate mobile artwork 1080 × 1350 (4:5). Never just shrink or crop the desktop one.
- Max 5 slides, auto-advance 5 s, pause on hover and touch, swipe, arrows, dots, keyboard support, no layout shift.
- Headline and button are real HTML text over the artwork.
- Starter slides: Class VI–VIII, Class IX–X, Class XI–XII, Home Tuition, Student Portal. Original illustrations until real photos arrive.
- Admin-editable config structure (add, reorder, schedule, hide).

## 2. "All Courses" mega menu
- Opens on hover with small close delay, click, and keyboard. Tap accordion on mobile.
- Left column: Class VI–VIII, IX–X, XI–XII, Home Tuition. Right panel: subject cards for hovered item.
- Only courses offered; no "coming soon" entries.

## 3. Announcement popup
- Appears after 8 s on public site, once per session. Never on portals or while a form is being filled.
- Close button, Escape, outside click, "Maybe later".
- Config/admin controls title, batch, start date, highlights, optional fee, button, on/off with expiry date.
- Off by default. No invented discounts, seat limits, guarantees, or payment claims.

## 4. Help chatbot ("Prakash Sahayak")
- Original friendly robot mascot, bottom right. One-time greeting bubble after 15 s.
- Rule-based with preset questions (not generative AI).
- Topics: classes and subjects, address, timings, home tuition, fees, demo class, how to register, student ID and password help, live class joining, talk to a person.
- Unknown answers (fees, timings) say so honestly and offer Call, WhatsApp, or Write to Us.
- Keyword matching for typed questions; unmatched opens "Write to Us".
- Must not overlap the mobile sticky bar.

## 5. Write to Us form
- Fields: name, phone, email (optional), class, subject of query, message, consent.
- Save to DB first, then email `pankumar185@gmail.com` via Resend (verified sending domain required). If email fails, query stays saved with retry status.
- Show reference number. Admin inbox statuses: New, Replied, Closed.

## 6. Registration form
- Step 1 student: name, date of birth, class, subjects, school, online or offline.
- Step 2 parent: name, phone, email, address.
- Step 3: parental consent, review, submit.
- "Pending approval" screen with reference number, admin notification, and confirmation email if provided.

## 7. Validation for every form
- Indian 10-digit mobile, email format, required fields, length limits, plain-language inline errors, keep data on failure, disable double submit, server-side validation, honeypot, rate limit.

## 8. Footer
- 4 columns: logo & short description; Explore; Support; Contact (address, phones, email, WhatsApp).
- Social icons only for real links that exist.
- No App Store / Play Store buttons; offer "Install as app" (PWA) instead.
- Automatic current year.

## 9. Acceptance
- Test at 360, 768, and 1440 px, by mouse, touch, and keyboard.
- Submit every form with valid, empty, and wrong input.
- Report email delivery status honestly (verified Resend domain & key required for real inbox delivery).
