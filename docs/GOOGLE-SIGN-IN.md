# Connecting Google sign-in after the prototype

The current button is a UI preview. No OAuth provider is installed and no Google requests are made. These steps describe a future Auth.js integration with the existing Next.js App Router; they are not implemented yet.

## 1. Create Google OAuth credentials

In [Google Cloud Console](https://console.cloud.google.com/), create/select a project, configure the OAuth consent screen with app name, support contact and intended audience, then create a **Web application** OAuth client. Add test users while the app is in testing mode.

For development, use `http://localhost:3000` consistently. Register this exact authorized redirect URI:

```text
http://localhost:3000/api/auth/callback/google
```

When you have a live domain, also register:

```text
https://YOUR-DOMAIN/api/auth/callback/google
```

The URI must match the browser origin and authentication route. Don't mix localhost and 127.0.0.1 during OAuth testing. The callback path and variable names are documented in the [Auth.js Google guide](https://authjs.dev/getting-started/providers/google).

## 2. Configure server-only secrets

Follow supported version and install steps in the [Auth.js installation guide](https://authjs.dev/getting-started/installation). Create `.env.local` (already gitignored) with:

```dotenv
AUTH_SECRET=GENERATE_A_RANDOM_SECRET_FOR_THIS_APP
AUTH_GOOGLE_ID=YOUR_GOOGLE_CLIENT_ID
AUTH_GOOGLE_SECRET=YOUR_GOOGLE_CLIENT_SECRET
```

Use the library’s secret generation command from its documentation. Set these variables on the hosting provider for production, using a separate production secret. Never prefix secrets with NEXT_PUBLIC or put them in concert.ts.

## 3. Wire up authentication

Implementation tasks:

1. Add Auth.js configuration in `src/auth.ts` with Google and custom sign-in page `/sign-in`.
2. Expose its GET/POST handlers at `src/app/api/auth/[...nextauth]/route.ts`.
3. Replace the informational Google button with the real sign-in action. Handle cancelled/failed OAuth inline.
4. Replace `src/lib/demo-auth.ts` and sessionStorage checks with secure server sessions. Delete public demo credentials.
5. Implement real sign-out and account display. Decide whether the dedicated organizer uses a designated Google account or a real email/password provider; the demo password is not reusable.

See [Auth.js installation](https://authjs.dev/getting-started/installation) and [Next.js authentication guidance](https://nextjs.org/docs/app/guides/authentication).

## 4. Separate organizer access

Google sign-in proves identity; it must not automatically grant organizer access. Assign roles in a trusted database or an explicit server-side allowlist of verified accounts. Check authorization in the admin server layout and every settings/reservation mutation and export endpoint. Ordinary supporters remain ordinary users. Never accept roles from forms or localStorage. See [Auth.js role-based access control](https://authjs.dev/guides/role-based-access-control).

## 5. Verify live integration

Test successful sign-in, cancellation, provider errors, sign-out, expired sessions, ordinary-user admin denial, direct unauthorized API requests and the production callback. Connect persistent reservations, referral validation and organizer-only payment review separately. OAuth configuration alone does not make bookings or tickets live.
