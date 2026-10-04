# SCFR preview UX contract

Source: user brief and clarification, 2026-10-03. Frontend draft, Kwerdas of the South, PHP 250, editable details and referral list, inactive payment, printable ticket preview, sign-in and dedicated organizer dashboard. Google setup instructions are requested after the draft. No live authentication, payments or reservations are authorized or implemented.

| Capability | Canonical owner                    | Source of truth     | Allowed variants             | Verification                              |
| ---------- | ---------------------------------- | ------------------- | ---------------------------- | ----------------------------------------- |
| Form       | BookingDialog and shared Input     | This contract       | local preview                | Playwright validation and back navigation |
| Scrollbar  | src/app/globals.css                | DESIGN.md           | global                       | computed style and narrow viewport        |
| Dialog     | components/ui/dialog.tsx           | Radix/shadcn        | booking                      | keyboard, Escape, focus restoration       |
| Search     | admin reservation toolbar          | This contract       | bounded local sample data    | clear, no results, filters                |
| Status     | admin-status live region           | This contract       | save / sample action / error | browser workflow tests                    |
| Table      | ReservationTable in admin/page.tsx | This contract       | overview / actionable        | export and status tests                   |
| Auth       | lib/demo-auth.ts                   | Frontend-only scope | public demo account          | errors, sign-out, access view             |

## State and persistence

- Booking: quantity and attendee details → draft payment → sample ticket. Codes are validated case-insensitively against the configured member list. Unknown codes show a correction hint; Pass is equally accessible. Quantity is bounded by maxTickets, default 6, without implying inventory.
- Booking state remains in React memory when closed; refresh clears it. Attendee details are never stored persistently or sent to an API. Back preserves values. Close restores focus to the exact opening button. Meaningful draft entry installs an unload guard.
- Permanent settings live in src/config/concert.ts. ConcertProvider loads validated localStorage overrides on mount; dashboard saves update this tab and browser only. Other open tabs require a reload. Only public event/referral data persists; no PII or credentials.
- Sign-in checks public dummy credentials and stores a sessionStorage demo flag. This is UI state, not security. Password is masked, revealable, never persisted and cleared on invalid login. Google button explains unavailable integration.
- Six fictional dashboard reservations are intentionally bounded. Search/filter/view are local component state rather than shareable URLs for this disposable fixture workspace. Status changes reset on navigation. CSV exports only visible sample records. Booking does not create dashboard records.
- Settings and referrals preserve unsaved edits across section changes. Saving referrals does not reset unsaved concert fields. Discard edits restores that editor’s saved data. Exiting via site links/sign-out is blocked while dirty with save/discard guidance; browser unload is guarded. Storage failures preserve edits for retry.

## Feedback and navigation

Save concert changes and Save member referrals stay in the editor and announce the result in the dashboard live region. Validation associates text errors and focuses the first invalid field. Simulate confirmation and Undo confirmation update sample counts and status; they never verify real payment. Empty search offers Clear filters. Successful demo sign-in opens /admin; sign-out returns to /sign-in.

## Responsive and accessibility

English, en-PH peso formatting, Philippine event time display. Visible focus, reduced-motion static spotlight, labeled controls and native tables. Table overflow is internal; forms scroll with the document. Mobile navigation horizontally scrolls, with sign-out available in the top bar. Print renders only a sample ticket marked NOT VALID FOR ENTRY. Automated axe checks supplement mobile, keyboard and print checks.

## Production work outstanding

Server authentication, explicit organizer roles, persistent inventory/reservations, server member lookup, manual payment verification, unpredictable per-ticket QR identifiers and authenticated atomic single-use check-in. Final schedule, capacity, payment deadlines, privacy/retention and cancellation policies must be confirmed before live reservations.
