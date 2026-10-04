'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useConcert } from '@/components/concert-provider';
import { formatPeso } from '@/config/concert';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Heart,
  MapPin,
  Menu,
  Music2,
  Ticket,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { BookingDialog } from '@/components/booking-dialog';

const faqs = [
  [
    'When and where is the concert?',
    'The concert date, time and venue are still being finalized. Confirmed details will be published here before reservations open.',
  ],
  [
    'How will I pay for my ticket?',
    'The organizers are considering a simple offline payment arrangement. The current payment page is a draft; no payments or actual reservations are accepted on this website yet.',
  ],
  [
    'What is a member referral code?',
    'It identifies the SCFR member who invited you, so they can receive credit for the referral. It is optional. Choose Pass if you don’t have a code. You can try the sample code shown in the booking preview.',
  ],
  [
    'Will I be able to print my ticket?',
    'The plan is to provide a printable ticket that can also be shown on your phone. Confirmed tickets will need a unique QR code, with staff checking admission and preventing reuse. For now, you can print a sample that is not valid for entry.',
  ],
];
export default function Home() {
  const { concert } = useConcert();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const bookingTrigger = useRef<HTMLButtonElement | null>(null);
  const book = (label = 'Explore tickets', variant: 'default' | 'outline' = 'default') => (
    <DialogTrigger asChild>
      <Button
        variant={variant}
        onClick={(event) => {
          bookingTrigger.current = event.currentTarget;
        }}
      >
        {label}
        <ArrowUpRight size={17} aria-hidden="true" />
      </Button>
    </DialogTrigger>
  );
  return (
    <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="header">
        <a href="#main" className="brand" aria-label="South Cotabato Family Rondalla home">
          <Image src="/images/ensemble.jpg" alt="" width={44} height={44} />
          <span>
            SOUTH COTABATO<span>FAMILY RONDALLA</span>
          </span>
        </a>
        <nav aria-label="Main navigation" className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            The ensemble
          </a>
          <a href="#cause" onClick={() => setMenuOpen(false)}>
            The cause
          </a>
          <a href="#questions" onClick={() => setMenuOpen(false)}>
            Good to know
          </a>
        </nav>
        <div className="header-actions">
          <Link className="sign-in-link" href="/sign-in">
            Sign in
          </Link>
          {book()}
          <Button
            className="menu-toggle"
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      <main id="main">
        <section
          ref={hero}
          className="hero"
          onPointerMove={(e) => {
            if (
              e.pointerType === 'touch' ||
              window.matchMedia('(prefers-reduced-motion: reduce)').matches
            )
              return;
            const rect = e.currentTarget.getBoundingClientRect();
            e.currentTarget.dataset.spotlight = 'on';
            hero.current?.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
            hero.current?.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
          }}
          onPointerLeave={(event) => {
            delete event.currentTarget.dataset.spotlight;
          }}
        >
          <Image
            src="/images/on-stage.jpg"
            alt="South Cotabato Family Rondalla musicians performing together on stage"
            fill
            priority
            sizes="100vw"
            className="hero-photo"
          />
          <div className="hero-shade" />
          <div className="spotlight" aria-hidden="true">
            <Image src="/images/on-stage.jpg" alt="" fill sizes="100vw" className="hero-photo" />
          </div>
          <div className="hero-content">
            <div className="hero-kicker">
              <span />A CONCERT FOR A CAUSE
            </div>
            <h1>
              {concert.title.includes(' of ') ? (
                <>
                  {concert.title.split(' of ')[0]}
                  <br />
                  <em>of {concert.title.split(' of ').slice(1).join(' of ')}</em>
                </>
              ) : (
                concert.title
              )}
            </h1>
            <p className="hero-subtitle">{concert.subtitle}</p>
            <p>
              For the music that brings us together.
              <br />
              For the dreams that take us further.
            </p>
            <div className="hero-buttons">
              {book('Be part of the evening')}
              <a className="text-link" href="#cause">
                Discover the cause <ArrowRight size={16} />
              </a>
            </div>
            <div className="presented">
              <Image
                src="/images/province.png"
                alt="Official seal of South Cotabato"
                width={42}
                height={42}
              />
              <span>
                From the heart of
                <br />
                <strong>South Cotabato</strong>
              </span>
            </div>
          </div>
          <div className="hero-bottom">
            <span className="spotlight-hint">MOVE YOUR CURSOR TO LIGHT THE STAGE</span>
            <a href="#concert">
              SCROLL TO DISCOVER <ArrowDown size={14} />
            </a>
          </div>
        </section>
        <section className="event-strip" id="concert" aria-label="Concert details">
          <div>
            <CalendarDays />
            <span>
              <small>THE EVENING</small>
              <strong>{concert.date}</strong>
            </span>
          </div>
          <div>
            <MapPin />
            <span>
              <small>THE SETTING</small>
              <strong>{concert.venue}</strong>
            </span>
          </div>
          <div>
            <Ticket />
            <span>
              <small>YOUR INVITATION</small>
              <strong>{formatPeso(concert.ticketPrice)} · General admission</strong>
            </span>
          </div>
          <span className="preview-tag">
            <span />
            Website preview
          </span>
        </section>
        <section className="about section" id="about">
          <div className="story-photo">
            <Image
              src="/images/namcya.jpg"
              alt="South Cotabato Family Rondalla with their string instruments at NAMCYA’s Golden Legacy celebration"
              width={1362}
              height={2048}
              sizes="(max-width: 760px) 90vw, 40vw"
            />
            <span className="photo-caption">
              A shared love for music. A family on and off stage.
            </span>
          </div>
          <div className="story-copy">
            <span className="eyebrow">Our strings. Our story.</span>
            <h2>
              More than an ensemble.
              <br />
              <em>A family.</em>
            </h2>
            <p>
              We are the South Cotabato Family Rondalla — a family of musicians carrying the sound
              of Filipino strings and the spirit of our province wherever we play.
            </p>
            <p>
              Every rehearsal, every performance, and every journey begins with the same thing: a
              love for making music together.
            </p>
            <div className="story-note">
              <Music2 aria-hidden="true" />
              <p>
                Rooted in tradition.
                <br />
                <strong>Ready for the next stage.</strong>
              </p>
            </div>
            <a href="#cause" className="text-link gold">
              Get to know our purpose <ArrowRight size={16} />
            </a>
          </div>
        </section>
        <section className="cause section" id="cause">
          <div className="cause-heading">
            <div>
              <span className="eyebrow">An evening with a purpose</span>
              <h2>
                Help our music
                <br />
                <em>go further.</em>
              </h2>
            </div>
            <p>
              This concert is a step toward our next chapter. Your support can help our musicians
              prepare, grow, and bring South Cotabato’s music to more stages.
            </p>
          </div>
          <div className="cause-grid">
            {[
              {
                icon: Music2,
                title: 'Keep the music growing',
                text: 'Support the preparation and practice behind every performance.',
              },
              {
                icon: MapPin,
                title: 'Bring our sound to new stages',
                text: 'Help make future competition journeys and performances possible.',
              },
              {
                icon: Heart,
                title: 'Carry our heritage forward',
                text: 'Be part of keeping the Filipino rondalla tradition alive through a new generation.',
              },
            ].map((item) => (
              <article key={item.title}>
                <item.icon aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="invitation section" id="tickets">
          <div>
            <span className="eyebrow">A seat for you. A step for us.</span>
            <h2>
              Good music.
              <br />
              <em>Even better company.</em>
            </h2>
            <p>
              Come for an evening of strings.
              <br />
              Be part of what happens next.
            </p>
            {book('Explore the ticket preview')}
          </div>
          <div className="invitation-ticket">
            <div className="mini-ticket">
              <div className="ticket-topline">
                <Music2 size={19} />
                <span>SCFR · A CONCERT FOR A CAUSE</span>
              </div>
              <h3>
                One evening.
                <br />
                <em>Many possibilities.</em>
              </h3>
              <div className="mini-ticket-bottom">
                <span>
                  GENERAL ADMISSION<small>{formatPeso(concert.ticketPrice)} per ticket</small>
                </span>
                <Ticket size={30} />
              </div>
            </div>
            <p>
              <Check size={14} />
              Optional member referral <span>·</span> Printable ticket preview
            </p>
          </div>
        </section>
        <section className="faq section" id="questions">
          <div>
            <span className="eyebrow">Good to know</span>
            <h2>
              A few notes
              <br />
              <em>before the evening.</em>
            </h2>
            <p>
              We’re still setting the stage.
              <br />
              Here’s what we can share so far.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <PlusIcon />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-main">
          <a className="footer-brand" href="#main">
            South Cotabato
            <br />
            <em>Family Rondalla</em>
          </a>
          <p>Many strings. One family.</p>
          <Image
            src="/images/province.png"
            alt="Province of South Cotabato"
            width={62}
            height={62}
          />
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} South Cotabato Family Rondalla</span>
          <span>Made for the music. Made for the future.</span>
          <span>Preview · Reservations not yet open</span>
        </div>
      </footer>
      <BookingDialog open={bookingOpen} returnFocus={() => bookingTrigger.current?.focus()} />
    </Dialog>
  );
}
function PlusIcon() {
  return (
    <span className="disclosure-plus" aria-hidden="true">
      +
    </span>
  );
}
