'use client';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Minus,
  Plus,
  Printer,
  Ticket,
  Users,
} from 'lucide-react';
import { useConcert } from '@/components/concert-provider';
import { formatPeso } from '@/config/concert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

export function BookingDialog({ open, returnFocus }: { open: boolean; returnFocus: () => void }) {
  const { concert } = useConcert();
  const [step, setStep] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [referral, setReferral] = useState('pass');
  const [code, setCode] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (open) heading.current?.focus();
  }, [step, open]);
  useEffect(() => {
    if (!name && !email && !code) return;
    const guard = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [name, email, code]);
  function next(event: React.FormEvent) {
    event.preventDefault();
    const issues: Record<string, string> = {};
    if (!name.trim()) issues.name = 'Enter a name for the sample ticket.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      issues.email = 'Enter an email address, such as name@example.com.';
    if (
      referral === 'code' &&
      !concert.referrals.some((member) => member.code === code.trim().toUpperCase())
    )
      issues.code = 'Code not found. Check the spelling, or choose Pass.';
    setErrors(issues);
    if (Object.keys(issues).length) {
      document.getElementById(Object.keys(issues)[0])?.focus();
      return;
    }
    setStep(1);
  }
  const matchedMember = concert.referrals.find(
    (member) => member.code === code.trim().toUpperCase(),
  );
  const credited =
    referral === 'code' && matchedMember
      ? `${matchedMember.name} · ${matchedMember.code}`
      : 'No referral';
  const total = formatPeso(concert.ticketPrice * quantity);
  return (
    <DialogContent
      onCloseAutoFocus={(event) => {
        event.preventDefault();
        returnFocus();
      }}
    >
      <div className="booking-header">
        <span className="eyebrow">Concert for a cause</span>
        <DialogTitle ref={heading} tabIndex={-1}>
          {
            [
              'Your evening starts here.',
              'A little closer to the music.',
              'A keepsake of what’s to come.',
            ][step]
          }
        </DialogTitle>
        <DialogDescription>
          Website preview only. No reservation is made and no payment is collected.
        </DialogDescription>
      </div>
      <ol className="steps" aria-label="Booking progress">
        {['Your details', 'Payment draft', 'Sample ticket'].map((label, i) => (
          <li
            key={label}
            aria-current={step === i ? 'step' : undefined}
            className={step >= i ? 'current' : ''}
          >
            <span>{step > i ? <Check size={12} aria-hidden="true" /> : i + 1}</span>
            {label}
          </li>
        ))}
      </ol>
      {step === 0 && (
        <form noValidate onSubmit={next}>
          <div className="quantity-row">
            <div>
              <strong>General admission</strong>
              <p>
                {formatPeso(concert.ticketPrice)} per ticket · {total} total
              </p>
            </div>
            <div className="quantity">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove one ticket"
                disabled={quantity === 1}
                onClick={() => setQuantity(quantity - 1)}
              >
                <Minus size={16} />
              </Button>
              <output aria-live="polite" aria-label="Ticket quantity">
                {quantity}
              </output>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Add one ticket"
                disabled={quantity >= concert.maxTickets}
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus size={16} />
              </Button>
            </div>
          </div>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <Input
              id="name"
              autoComplete="name"
              value={name}
              maxLength={100}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              aria-invalid={!!errors.name}
              aria-describedby="name-error"
            />
            <p id="name-error" className="field-error">
              {errors.name}
            </p>
          </div>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              maxLength={254}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              aria-describedby="email-error"
            />
            <p id="email-error" className="field-error">
              {errors.email}
            </p>
          </div>
          <fieldset>
            <legend>Did a member invite you?</legend>
            <p className="field-help">Give them credit, or feel free to pass.</p>
            <div className="referral-choices">
              <label className={referral === 'code' ? 'selected' : ''}>
                <input
                  type="radio"
                  name="referral"
                  value="code"
                  checked={referral === 'code'}
                  onChange={() => setReferral('code')}
                />
                <Users size={16} aria-hidden="true" />I have a code
              </label>
              <label className={referral === 'pass' ? 'selected' : ''}>
                <input
                  type="radio"
                  name="referral"
                  value="pass"
                  checked={referral === 'pass'}
                  onChange={() => setReferral('pass')}
                />
                Pass
              </label>
            </div>
            {referral === 'code' && (
              <div className="field referral-field">
                <label htmlFor="code">Member referral code</label>
                <Input
                  id="code"
                  value={code}
                  maxLength={40}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={concert.referrals[0]?.code ?? 'Enter your member’s code'}
                  aria-invalid={!!errors.code}
                  aria-describedby="code-help code-error"
                />
                <p id="code-help" className="field-help">
                  {concert.referrals.length
                    ? `Preview code: ${concert.referrals[0].code}.`
                    : 'No member codes have been added. Choose Pass to continue.'}
                </p>
                <p id="code-error" className="field-error">
                  {errors.code}
                </p>
              </div>
            )}
          </fieldset>
          <p className="privacy-note">
            Use sample details to explore. Nothing is sent or saved; refreshing clears this draft.
          </p>
          <Button className="full-width" type="submit">
            Continue to payment draft <ArrowRight size={16} />
          </Button>
        </form>
      )}
      {step === 1 && (
        <div className="payment-stage">
          <div className="notice">
            <CreditCard size={21} aria-hidden="true" />
            <div>
              <strong>Payment arrangements are still being planned.</strong>
              <p>
                The organizers will confirm how and where to pay. Please don’t send money using this
                preview.
              </p>
            </div>
          </div>
          <dl className="order-summary">
            <div>
              <dt>Guest</dt>
              <dd>{name}</dd>
            </div>
            <div>
              <dt>Tickets</dt>
              <dd>{quantity} × General admission</dd>
            </div>
            <div>
              <dt>Referral</dt>
              <dd>{credited}</dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>{total}</dd>
            </div>
          </dl>
          <div className="planned-payment">
            <span className="eyebrow">Proposed arrangement · not final</span>
            <h3>Pay directly to the organizers</h3>
            <p>
              A simple offline payment option is being considered. Instructions and confirmation
              will be available once arrangements are finalized.
            </p>
            <Button disabled variant="outline">
              <CreditCard size={16} />
              Payments not open
            </Button>
          </div>
          <div className="form-actions">
            <Button variant="ghost" onClick={() => setStep(0)}>
              <ArrowLeft size={16} />
              Back
            </Button>
            <Button onClick={() => setStep(2)}>
              Preview sample ticket <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      )}
      {step === 2 && (
        <div>
          <article className="sample-ticket" id="sample-ticket">
            <div className="ticket-main">
              <span className="eyebrow">South Cotabato Family Rondalla</span>
              <h3>{concert.title}</h3>
              <p>A concert for a cause</p>
              <div className="ticket-rule" />
              <dl>
                <div>
                  <dt>Guest</dt>
                  <dd>{name}</dd>
                </div>
                <div>
                  <dt>Admission</dt>
                  <dd>
                    {quantity} {quantity === 1 ? 'guest' : 'guests'}
                  </dd>
                </div>
                <div>
                  <dt>Date & venue</dt>
                  <dd>
                    {concert.date}
                    <br />
                    {concert.time}
                    <br />
                    {concert.venue}
                  </dd>
                </div>
                <div>
                  <dt>Referral</dt>
                  <dd>{credited}</dd>
                </div>
              </dl>
            </div>
            <div className="ticket-stub">
              <Ticket size={42} aria-hidden="true" />
              <strong>SAMPLE</strong>
              <span>
                NOT VALID
                <br />
                FOR ENTRY
              </span>
              <small>
                No payment received
                <br />
                No booking created
              </small>
            </div>
          </article>
          <p className="privacy-note">
            This is a design preview. Confirmed tickets will need a unique QR code and organizer
            verification before they can be used for entry.
          </p>
          <div className="form-actions">
            <Button variant="ghost" onClick={() => setStep(1)}>
              <ArrowLeft size={16} />
              Back
            </Button>
            <Button onClick={() => window.print()}>
              <Printer size={16} />
              Print sample
            </Button>
          </div>
        </div>
      )}
    </DialogContent>
  );
}
