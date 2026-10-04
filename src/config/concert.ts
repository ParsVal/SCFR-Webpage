/** Edit this file to change the permanent website defaults.
 * Dashboard changes are local browser previews and do not overwrite this file.
 * Referral codes are case-insensitive. Keep each code unique.
 */
export type MemberReferral = { code: string; name: string };
export type ConcertConfig = {
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  ticketPrice: number;
  maxTickets: number;
  referrals: MemberReferral[];
};
export const concertConfig: ConcertConfig = {
  title: 'Kwerdas of the South',
  subtitle: 'An evening of strings. A future of possibilities.',
  date: 'Date to be announced',
  time: 'Time to be announced',
  venue: 'Venue to be announced',
  ticketPrice: 250,
  maxTickets: 6,
  referrals: [
    { code: 'SCFR-DEMO', name: 'Demo member' },
    // Add members here, for example: { code: 'SCFR-ANA', name: 'Ana' },
  ],
};
export const formatPeso = (amount: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(amount);
export function validConfig(value: unknown): value is ConcertConfig {
  if (!value || typeof value !== 'object') return false;
  const c = value as ConcertConfig;
  return (
    ['title', 'subtitle', 'date', 'time', 'venue'].every(
      (key) =>
        typeof c[key as keyof ConcertConfig] === 'string' &&
        String(c[key as keyof ConcertConfig]).trim().length > 0 &&
        String(c[key as keyof ConcertConfig]).length <= 200,
    ) &&
    Number.isInteger(c.ticketPrice) &&
    c.ticketPrice > 0 &&
    c.ticketPrice <= 100000 &&
    Number.isInteger(c.maxTickets) &&
    c.maxTickets >= 1 &&
    c.maxTickets <= 50 &&
    Array.isArray(c.referrals) &&
    c.referrals.length <= 100 &&
    c.referrals.every(
      (r) =>
        r &&
        typeof r.name === 'string' &&
        r.name.trim().length > 0 &&
        r.name.length <= 100 &&
        typeof r.code === 'string' &&
        /^[A-Z0-9-]{2,40}$/.test(r.code),
    ) &&
    new Set(c.referrals.map((r) => r.code)).size === c.referrals.length
  );
}
