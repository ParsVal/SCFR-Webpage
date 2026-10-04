# Kwerdas of the South — SCFR concert preview

Next.js App Router, TypeScript, Tailwind CSS and locally owned shadcn-style Radix primitives. All four requested images are used. Frontend prototype only: no live bookings, payments, authentication or secure ticket issuance.

## Run

```sh
npm install
npm run dev
```

Open http://localhost:3000. Routes: `/`, `/sign-in`, `/admin`.

On this Windows machine, the global npm launcher points to a missing roaming installation. If `npm` fails, use the bundled npm CLI directly:

```powershell
node "C:/Program Files/nodejs/node_modules/npm/bin/npm-cli.js" run dev
```

## Demo organizer account

- Email: `admin@scfr.test`
- Password: `ScfrDemo250!`
- Enter these details manually, then click **Open organizer preview**. Credentials are not displayed on the sign-in page.

These are public dummy credentials, not a secure account. The Google button explains that it is not connected. The dashboard contains six fictional reservations; none are submitted from the ticket form.

## Edit concert details and member codes

Permanent defaults are in **src/config/concert.ts**. Edit the title, subtitle, date/time text, venue, ticket price, quantity limit and `referrals` list. Example:

```ts
referrals: [
  { code: 'SCFR-DEMO', name: 'Demo member' },
  { code: 'SCFR-ANA', name: 'Ana' },
  { code: 'SCFR-JUAN', name: 'Juan' },
],
```

Codes must be unique uppercase letters, numbers and hyphens, 2–40 characters. Guest entry is case-insensitive. Replace demo names with the actual member list.

Dashboard edits update the public preview in the same browser. These localStorage overrides persist after refresh and take precedence over file defaults. They do not edit source files or publish anything. Clear this site’s browser data to return to file defaults. Other open tabs need a reload. Attendee details and passwords are not saved in localStorage.

Demo credentials live in `src/lib/demo-auth.ts`; fictional reservations in `src/config/demo-reservations.ts`. Neither should be reused for production authentication or records.

## What works

- Responsive black/gold landing page and mouse spotlight, static for touch/reduced motion.
- Ticket quantity and peso totals, inline validation, referral matching or Pass.
- Inactive payment draft, sample ticket and print-only styling; no fake QR.
- Sign-in form validation and password visibility; organizer demo session and sign-out.
- Organizer overview, searchable/filterable sample table, reversible status simulation and CSV export.
- Editable concert and member settings, duplicate code checks, discard and unsaved change protection.

## Connect Google later

See **docs/GOOGLE-SIGN-IN.md**. Adding environment variables alone will not activate Google sign-in: mock auth and route checks must be replaced with real server authentication.

## Verification

```sh
npm run typecheck
npm run build
npm run format:check
npm test
```

Browser tests expect the app on http://127.0.0.1:3000 and installed Google Chrome (`channel: 'chrome'` in playwright.config.ts). Start the dev server first. Tests cover referrals, back navigation, totals, print visibility, dialog focus, sign-in errors, sign-out, settings propagation, mobile layout and axe accessibility. Screenshots are written to `artifacts/`. Use `npm run format` after source edits.

## Production ticket approach

A printout cannot prevent copying. Issue one unpredictable QR token per paid ticket from the server. Door staff scan against the database; an authenticated atomic check-in changes unused → used and rejects repeats. Never generate signing secrets or admission authorization in browser code. This sample deliberately has no working QR or admission entitlement.

An offline payment workflow can later be: reservation pending → organizer confirms payment → ticket issued → checked in. Payment instructions and operating policies still need organizer approval.
