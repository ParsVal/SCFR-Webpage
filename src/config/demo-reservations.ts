/** Fictional dashboard fixtures only. Not connected to the public booking preview. */
export type DemoReservation = {
  id: string;
  guest: string;
  tickets: number;
  referral: string;
  status: 'Pending' | 'Confirmed';
};
export const demoReservations: DemoReservation[] = [
  {
    id: 'DEMO-001',
    guest: 'Sample guest A',
    tickets: 2,
    referral: 'SCFR-DEMO',
    status: 'Confirmed',
  },
  {
    id: 'DEMO-002',
    guest: 'Sample guest B',
    tickets: 3,
    referral: 'No referral',
    status: 'Pending',
  },
  {
    id: 'DEMO-003',
    guest: 'Sample guest C',
    tickets: 1,
    referral: 'SCFR-DEMO',
    status: 'Confirmed',
  },
  {
    id: 'DEMO-004',
    guest: 'Sample guest D',
    tickets: 4,
    referral: 'No referral',
    status: 'Pending',
  },
  { id: 'DEMO-005', guest: 'Sample guest E', tickets: 2, referral: 'SCFR-DEMO', status: 'Pending' },
  {
    id: 'DEMO-006',
    guest: 'Sample guest F',
    tickets: 1,
    referral: 'No referral',
    status: 'Confirmed',
  },
];
