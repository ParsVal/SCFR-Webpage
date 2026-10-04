'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleDollarSign,
  Clock3,
  Download,
  LayoutDashboard,
  LogOut,
  Music2,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Ticket,
  Users,
  X,
} from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { useConcert } from '@/components/concert-provider';
import { formatPeso, validConfig, type ConcertConfig, type MemberReferral } from '@/config/concert';
import { demoReservations, type DemoReservation } from '@/config/demo-reservations';
import { DEMO_SESSION_KEY, hasDemoSession } from '@/lib/demo-auth';

type View = 'Overview' | 'Reservations' | 'Member referrals' | 'Concert settings';
const views = [
  { name: 'Overview' as View, icon: LayoutDashboard },
  { name: 'Reservations' as View, icon: Ticket },
  { name: 'Member referrals' as View, icon: Users },
  { name: 'Concert settings' as View, icon: Settings },
];

export default function Dashboard() {
  const router = useRouter();
  const { concert } = useConcert();
  const [access, setAccess] = useState<'loading' | 'demo' | 'none'>('loading');
  const [view, setView] = useState<View>('Overview');
  const [reservations, setReservations] = useState(demoReservations);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [status, setStatus] = useState('');
  const [dirtySettings, setDirtySettings] = useState(false);
  const [dirtyReferrals, setDirtyReferrals] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setAccess(hasDemoSession() ? 'demo' : 'none');
  }, []);
  useEffect(() => {
    heading.current?.focus();
    document.title = `${view} | SCFR organizer preview`;
  }, [view]);
  useEffect(() => {
    if (!dirtySettings && !dirtyReferrals) return;
    const guard = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [dirtySettings, dirtyReferrals]);
  const dirty = dirtySettings || dirtyReferrals;
  const confirmed = reservations.filter((r) => r.status === 'Confirmed');
  const tickets = reservations.reduce((n, r) => n + r.tickets, 0);
  const confirmedTickets = confirmed.reduce((n, r) => n + r.tickets, 0);
  const filtered = reservations.filter(
    (r) =>
      (filter === 'All' || r.status === filter) &&
      `${r.id} ${r.guest} ${r.referral}`.toLowerCase().includes(query.toLowerCase()),
  );
  function toggleReservation(id: string) {
    setReservations((previous) =>
      previous.map((r) =>
        r.id === id ? { ...r, status: r.status === 'Pending' ? 'Confirmed' : 'Pending' } : r,
      ),
    );
    setStatus(`${id} sample status updated. No real payment was verified.`);
  }
  function exportCsv() {
    const lines = [
      ['SAMPLE DATA ONLY', 'Not real reservations'],
      ['Reference', 'Guest', 'Tickets', 'Referral', 'Status'],
      ...filtered.map((r) => [r.id, r.guest, String(r.tickets), r.referral, r.status]),
    ];
    const csv = lines
      .map((row) => row.map((v) => `"${v.replaceAll('"', '""')}"`).join(','))
      .join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scfr-sample-reservations.csv';
    a.click();
    URL.revokeObjectURL(url);
    setStatus('Sample reservations exported.');
  }
  if (access !== 'demo')
    return (
      <main className="not-found">
        <ShieldCheck size={40} className="gold" />
        <h1>{access === 'loading' ? 'Opening backstage…' : 'The organizer entrance.'}</h1>
        <p>
          {access === 'loading'
            ? 'Checking the demo session.'
            : 'Sign in with the public demo account to explore the dashboard.'}
        </p>
        {access === 'none' && (
          <Link className={buttonVariants()} href="/sign-in">
            Go to sign in <ArrowRight size={16} />
          </Link>
        )}
        <Link href="/" className="text-link">
          Back to the concert
        </Link>
      </main>
    );
  return (
    <div className="admin-shell">
      <a className="skip-link" href="#admin-main">
        Skip to dashboard
      </a>
      <aside className="admin-sidebar">
        <Link
          className="admin-brand"
          href="/"
          onClick={(e) => {
            if (dirty) {
              e.preventDefault();
              setStatus('Save or discard your preview edits before leaving the dashboard.');
            }
          }}
        >
          <Music2 size={27} />
          <span>
            SCFR<small>ORGANIZER STUDIO</small>
          </span>
        </Link>
        <div className="sidebar-label">YOUR CONCERT</div>
        <nav aria-label="Dashboard sections">
          {views.map((item) => (
            <button
              key={item.name}
              onClick={() => setView(item.name)}
              className={view === item.name ? 'active' : ''}
              aria-pressed={view === item.name}
            >
              <item.icon size={18} />
              {item.name}
              {item.name === 'Reservations' && <span>{reservations.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="preview-tag">
            <span />
            Interactive preview
          </span>
          <p>Sample data. No real bookings or payments.</p>
          <div className="organizer-profile">
            <span>SC</span>
            <div>
              <strong>SCFR Organizer</strong>
              <small>Demo account</small>
            </div>
          </div>
          <Button
            variant="ghost"
            className="full-width"
            disabled={dirty}
            onClick={() => {
              sessionStorage.removeItem(DEMO_SESSION_KEY);
              router.replace('/sign-in');
            }}
          >
            <LogOut size={16} />
            Sign out
          </Button>
          {dirty && <small>Save your preview edits before signing out.</small>}
        </div>
      </aside>
      <div className="admin-workspace">
        <header className="admin-topbar">
          <span>
            Organizer studio <span className="crumb-divider">/</span> {view}
          </span>
          <div className="topbar-actions">
            {dirty ? (
              <span className="unsaved-label">Unsaved preview edits</span>
            ) : (
              <Link href="/" className="text-link">
                View concert site <ArrowUpRight size={15} />
              </Link>
            )}
            <Button
              className="mobile-sign-out"
              variant="ghost"
              size="sm"
              disabled={dirty}
              onClick={() => {
                sessionStorage.removeItem(DEMO_SESSION_KEY);
                router.replace('/sign-in');
              }}
            >
              Sign out
            </Button>
          </div>
        </header>
        <main className="admin-main" id="admin-main">
          <div className="dashboard-title">
            <div>
              <span className="eyebrow">Kwerdas, behind the scenes</span>
              <h1 ref={heading} tabIndex={-1}>
                {view === 'Overview' ? 'A little preparation. A great evening.' : view}
              </h1>
              <p>
                {view === 'Overview'
                  ? `Here’s a sample of how you’ll manage ${concert.title}.`
                  : view === 'Reservations'
                    ? 'Explore sample bookings and their payment-review states.'
                    : view === 'Member referrals'
                      ? 'Give every invitation a name. Add and edit your member codes.'
                      : 'Make the evening your own. Update the details in this browser.'}
              </p>
            </div>
            <span className="preview-tag">
              <span />
              Demo workspace
            </span>
          </div>
          <div className="admin-notice">
            <ShieldCheck size={16} />
            <span>
              Frontend demo only. Account access is simulated; all reservations below are fictional.
            </span>
          </div>
          <div className="admin-status" role="status">
            {status}
          </div>
          <section hidden={view !== 'Overview'} aria-label="Overview">
            <div className="stat-grid">
              {[
                {
                  label: 'Sample tickets',
                  value: tickets,
                  detail: `Across ${reservations.length} sample reservations`,
                  icon: Ticket,
                },
                {
                  label: 'Simulated confirmed value',
                  value: formatPeso(confirmedTickets * concert.ticketPrice),
                  detail: 'No money has been collected',
                  icon: CircleDollarSign,
                },
                {
                  label: 'Awaiting review',
                  value: reservations.length - confirmed.length,
                  detail: 'Sample pending reservations',
                  icon: Clock3,
                },
                {
                  label: 'Member codes',
                  value: concert.referrals.length,
                  detail: 'In your editable referral list',
                  icon: Users,
                },
              ].map((stat) => (
                <article className="stat-card" key={stat.label}>
                  <div>
                    <span>{stat.label}</span>
                    <stat.icon size={18} />
                  </div>
                  <strong>{stat.value}</strong>
                  <p>{stat.detail}</p>
                </article>
              ))}
            </div>
            <div className="dashboard-columns">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h2>Recent reservations</h2>
                    <p>A preview of your guest list</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setView('Reservations')}>
                    View all <ArrowRight size={14} />
                  </Button>
                </div>
                <ReservationTable rows={reservations.slice(0, 4)} price={concert.ticketPrice} />
              </div>
              <div className="concert-card">
                <Image src="/images/on-stage.jpg" alt="SCFR on stage" width={600} height={300} />
                <div>
                  <span className="eyebrow">Your next performance</span>
                  <h2>{concert.title}</h2>
                  <p>
                    {concert.date}
                    <br />
                    {concert.venue}
                  </p>
                  <div className="concert-card-price">
                    <span>General admission</span>
                    <strong>{formatPeso(concert.ticketPrice)}</strong>
                  </div>
                  <Button
                    variant="outline"
                    className="full-width"
                    onClick={() => setView('Concert settings')}
                  >
                    Edit concert details <ArrowRight size={15} />
                  </Button>
                </div>
              </div>
            </div>
            <div className="readiness panel">
              <div>
                <span className="eyebrow">Before the curtain rises</span>
                <h2>A few things to finalize</h2>
              </div>
              <div>
                <p>
                  <Check size={16} />
                  Concert title and ticket price
                </p>
                <p>
                  <Clock3 size={16} />
                  Confirm the date and venue
                </p>
                <p>
                  <Clock3 size={16} />
                  Connect sign-in and reservation storage
                </p>
                <p>
                  <Clock3 size={16} />
                  Finalize payment and ticket verification
                </p>
              </div>
            </div>
          </section>
          <section hidden={view !== 'Reservations'} aria-label="Reservations">
            <div className="panel">
              <div className="reservation-toolbar">
                <div className="search-input">
                  <Search size={17} />
                  <label className="sr-only" htmlFor="reservation-search">
                    Search sample reservations
                  </label>
                  <Input
                    ref={search}
                    id="reservation-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search name, reference or referral…"
                  />
                  {query && (
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Clear search"
                      onClick={() => {
                        setQuery('');
                        search.current?.focus();
                      }}
                    >
                      <X size={15} />
                    </Button>
                  )}
                </div>
                <Button variant="outline" size="sm" onClick={exportCsv} disabled={!filtered.length}>
                  <Download size={15} />
                  Export samples
                </Button>
              </div>
              <div className="filter-row" aria-label="Reservation status filter">
                {['All', 'Pending', 'Confirmed'].map((f) => (
                  <Button
                    key={f}
                    variant="ghost"
                    size="sm"
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </Button>
                ))}
              </div>
              <ReservationTable
                rows={filtered}
                price={concert.ticketPrice}
                onToggle={toggleReservation}
              />
              {!filtered.length && (
                <div className="empty-state">
                  <Search size={26} />
                  <h3>No matching reservations</h3>
                  <p>Try another name, or clear the filters.</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setQuery('');
                      setFilter('All');
                      search.current?.focus();
                    }}
                  >
                    Clear filters
                  </Button>
                </div>
              )}
              <p className="table-note" role="status">
                Showing {filtered.length} of {reservations.length} sample reservations. Changes
                reset when you leave the dashboard.
              </p>
            </div>
          </section>
          <section hidden={view !== 'Member referrals'} aria-label="Member referrals">
            <ReferralEditor onDirty={setDirtyReferrals} onStatus={setStatus} />
          </section>
          <section hidden={view !== 'Concert settings'} aria-label="Concert settings">
            <ConcertEditor onDirty={setDirtySettings} onStatus={setStatus} />
          </section>
        </main>
        <footer className="admin-footer">
          South Cotabato Family Rondalla <span>Made for the people behind the music.</span>
        </footer>
      </div>
    </div>
  );
}

function ReservationTable({
  rows,
  price,
  onToggle,
}: {
  rows: DemoReservation[];
  price: number;
  onToggle?: (id: string) => void;
}) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Sample reservations table">
      <table>
        <thead>
          <tr>
            <th scope="col">Guest / reference</th>
            <th scope="col">Tickets</th>
            <th scope="col">Total</th>
            <th scope="col">Status</th>
            {onToggle && (
              <>
                <th scope="col">Referral</th>
                <th scope="col">Demo action</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>
                <strong>{r.guest}</strong>
                <small>{r.id}</small>
              </td>
              <td>{r.tickets}</td>
              <td>{formatPeso(r.tickets * price)}</td>
              <td>
                <span className={`status-badge ${r.status.toLowerCase()}`}>
                  {r.status === 'Confirmed' ? <Check size={12} /> : <Clock3 size={12} />} {r.status}
                </span>
              </td>
              {onToggle && (
                <>
                  <td>{r.referral}</td>
                  <td>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`${r.status === 'Pending' ? 'Confirm' : 'Undo confirmation for'} ${r.id} sample`}
                      onClick={() => onToggle(r.id)}
                    >
                      {r.status === 'Pending' ? 'Simulate confirmation' : 'Undo confirmation'}
                    </Button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ConcertEditor({
  onDirty,
  onStatus,
}: {
  onDirty: (dirty: boolean) => void;
  onStatus: (s: string) => void;
}) {
  const { concert, save } = useConcert();
  const [draft, setDraft] = useState(concert);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dirty = ['title', 'subtitle', 'date', 'time', 'venue', 'ticketPrice', 'maxTickets'].some(
    (k) => draft[k as keyof ConcertConfig] !== concert[k as keyof ConcertConfig],
  );
  useEffect(() => {
    onDirty(dirty);
  }, [dirty, onDirty]);
  const previousConcert = useRef(concert);
  useEffect(() => {
    const keys = [
      'title',
      'subtitle',
      'date',
      'time',
      'venue',
      'ticketPrice',
      'maxTickets',
    ] as const;
    if (keys.some((key) => previousConcert.current[key] !== concert[key])) setDraft(concert);
    previousConcert.current = concert;
  }, [concert]);
  const fields = [
    { key: 'title', label: 'Concert title' },
    { key: 'subtitle', label: 'Subtitle' },
    {
      key: 'date',
      label: 'Concert date',
      help: 'Use display text, e.g. December 12, 2026, or Date to be announced.',
    },
    { key: 'time', label: 'Time', help: 'Include the local time, e.g. 6:00 PM (Philippine time).' },
    { key: 'venue', label: 'Venue' },
    { key: 'ticketPrice', label: 'Ticket price (PHP)', help: 'Whole pesos, from 1 to 100,000.' },
    {
      key: 'maxTickets',
      label: 'Maximum tickets per preview',
      help: 'From 1 to 50. This is a demo limit, not venue capacity.',
    },
  ];
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const issues: Record<string, string> = {};
    fields.forEach((f) => {
      const v = draft[f.key as keyof ConcertConfig];
      if (f.key === 'ticketPrice' && (!Number.isInteger(v) || Number(v) < 1 || Number(v) > 100000))
        issues[f.key] = 'Enter a whole peso amount from 1 to 100,000.';
      else if (f.key === 'maxTickets' && (!Number.isInteger(v) || Number(v) < 1 || Number(v) > 50))
        issues[f.key] = 'Enter a whole number from 1 to 50.';
      else if (typeof v === 'string' && !v.trim())
        issues[f.key] = 'Enter a value, or use To be announced.';
    });
    setErrors(issues);
    if (Object.keys(issues).length) {
      document.getElementById(`setting-${Object.keys(issues)[0]}`)?.focus();
      return;
    }
    const result = save({ ...draft, referrals: concert.referrals });
    onStatus(
      result
        ? 'Concert changes saved in this browser. The public preview is updated.'
        : 'Couldn’t save. Check your values and allow browser storage, then retry.',
    );
  }
  return (
    <form className="panel settings-panel" noValidate onSubmit={submit}>
      <div className="panel-heading">
        <div>
          <h2>Concert details</h2>
          <p>Saved locally in this browser. No live site is changed.</p>
        </div>
        <Music2 size={22} />
      </div>
      <div className="settings-fields">
        {fields.map((f) => {
          const numeric = f.key === 'ticketPrice' || f.key === 'maxTickets';
          return (
            <FormField
              key={f.key}
              id={`setting-${f.key}`}
              label={f.label}
              help={f.help}
              type={numeric ? 'number' : 'text'}
              maxLength={numeric ? undefined : 200}
              value={String(draft[f.key as keyof ConcertConfig])}
              onChange={(e) =>
                setDraft({ ...draft, [f.key]: numeric ? Number(e.target.value) : e.target.value })
              }
              error={errors[f.key]}
            />
          );
        })}
      </div>
      <div className="settings-actions">
        <p>{dirty ? 'You have unsaved changes.' : 'Your preview is up to date.'}</p>
        <div className="settings-buttons">
          {dirty && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setDraft(concert);
                setErrors({});
                onStatus('Unsaved concert edits discarded.');
              }}
            >
              Discard edits
            </Button>
          )}
          <Button type="submit">
            Save concert changes <Check size={15} />
          </Button>
        </div>
      </div>
      <p className="config-note">
        For permanent defaults, edit <code>src/config/concert.ts</code>. Browser preview values
        override that file until site data is cleared.
      </p>
    </form>
  );
}

function ReferralEditor({
  onDirty,
  onStatus,
}: {
  onDirty: (dirty: boolean) => void;
  onStatus: (s: string) => void;
}) {
  const { concert, save } = useConcert();
  const [members, setMembers] = useState<MemberReferral[]>(concert.referrals);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dirty = JSON.stringify(members) !== JSON.stringify(concert.referrals);
  useEffect(() => {
    onDirty(dirty);
  }, [dirty, onDirty]);
  useEffect(() => {
    setMembers(concert.referrals);
  }, [concert.referrals]);
  function update(i: number, key: keyof MemberReferral, value: string) {
    setMembers((previous) => previous.map((m, n) => (n === i ? { ...m, [key]: value } : m)));
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const normalized = members.map((m) => ({
      name: m.name.trim(),
      code: m.code.trim().toUpperCase(),
    }));
    const issues: Record<string, string> = {};
    normalized.forEach((m, i) => {
      if (!m.name) issues[`member-${i}`] = 'Enter the member’s name.';
      if (!/^[A-Z0-9-]{2,40}$/.test(m.code))
        issues[`code-${i}`] = 'Use 2–40 letters, numbers or hyphens.';
      else if (normalized.some((r, j) => j !== i && r.code === m.code))
        issues[`code-${i}`] = 'Each member needs a unique code.';
    });
    setErrors(issues);
    if (Object.keys(issues).length) {
      document.getElementById(Object.keys(issues)[0])?.focus();
      return;
    }
    if (!validConfig({ ...concert, referrals: normalized })) {
      onStatus(
        'Check the member list before saving. A maximum of 100 codes is supported in this preview.',
      );
      return;
    }
    const result = save({ ...concert, referrals: normalized });
    onStatus(
      result
        ? 'Member referrals saved in this browser. The booking preview now accepts these codes.'
        : 'Couldn’t save the member list. Allow browser storage and retry.',
    );
  }
  return (
    <form className="panel settings-panel" noValidate onSubmit={submit}>
      <div className="panel-heading">
        <div>
          <h2>Your member list</h2>
          <p>Codes are case-insensitive and give members credit for their invitations.</p>
        </div>
        <Users size={22} />
      </div>
      <div className="member-editor">
        {members.map((member, i) => (
          <div className="member-row" key={i}>
            <span className="member-number">{String(i + 1).padStart(2, '0')}</span>
            <FormField
              id={`member-${i}`}
              label="Member name"
              value={member.name}
              maxLength={100}
              onChange={(e) => update(i, 'name', e.target.value)}
              error={errors[`member-${i}`]}
            />
            <FormField
              id={`code-${i}`}
              label="Referral code"
              value={member.code}
              maxLength={40}
              onChange={(e) => update(i, 'code', e.target.value)}
              error={errors[`code-${i}`]}
            />
          </div>
        ))}
        {!members.length && <p>No members yet. Add a member to create your first referral code.</p>}
        <Button
          type="button"
          variant="outline"
          disabled={members.length >= 100}
          onClick={() => setMembers([...members, { name: '', code: '' }])}
        >
          <Plus size={16} />
          Add member
        </Button>
      </div>
      <div className="settings-actions">
        <p>
          {dirty
            ? 'You have unsaved changes.'
            : `${members.length} member code${members.length === 1 ? '' : 's'} available.`}
        </p>
        <div className="settings-buttons">
          {dirty && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setMembers(concert.referrals);
                setErrors({});
                onStatus('Unsaved member edits discarded.');
              }}
            >
              Discard edits
            </Button>
          )}
          <Button type="submit">
            Save member referrals <Check size={15} />
          </Button>
        </div>
      </div>
      <p className="config-note">
        Permanent list: <code>referrals</code> in <code>src/config/concert.ts</code>. These are
        public attribution codes, not passwords.
      </p>
    </form>
  );
}
