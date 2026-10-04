// PUBLIC DEMO CREDENTIALS. This is UI state, never an authentication boundary.
// Replace this entire module with server-side auth before deploying a live service.
export const DEMO_ADMIN = { email: 'admin@scfr.test', password: 'ScfrDemo250!' };
export const DEMO_SESSION_KEY = 'scfr-demo-organizer';
export function hasDemoSession() {
  try {
    return sessionStorage.getItem(DEMO_SESSION_KEY) === 'preview';
  } catch {
    return false;
  }
}
