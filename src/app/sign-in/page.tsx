'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/ui/form-field';
import { DEMO_ADMIN, DEMO_SESSION_KEY } from '@/lib/demo-auth';
import { useConcert } from '@/components/concert-provider';

export default function SignIn() {
  const { concert } = useConcert();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [googleInfo, setGoogleInfo] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [commonError, setCommonError] = useState('');
  function signIn(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    const issues: Record<string, string> = {};
    if (!email.trim()) issues.email = 'Enter your organizer email address.';
    if (!password) issues.password = 'Enter your organizer password.';
    setErrors(issues);
    setCommonError('');
    if (Object.keys(issues).length) {
      document.getElementById(Object.keys(issues)[0])?.focus();
      return;
    }
    if (email.trim().toLowerCase() !== DEMO_ADMIN.email || password !== DEMO_ADMIN.password) {
      setCommonError('The email or password is incorrect. Check your details and try again.');
      setPassword('');
      document.getElementById('password')?.focus();
      return;
    }
    try {
      sessionStorage.setItem(DEMO_SESSION_KEY, 'preview');
      setBusy(true);
      router.push('/admin');
    } catch {
      setCommonError(
        'Browser storage is unavailable. Allow session storage to open the organizer preview.',
      );
    }
  }
  return (
    <main className="auth-page">
      <section className="auth-visual">
        <Image
          src="/images/on-stage.jpg"
          alt="The SCFR musicians on stage"
          fill
          priority
          sizes="(max-width: 760px) 100vw, 50vw"
        />
        <div className="auth-visual-shade" />
        <Link href="/" className="auth-home">
          <ArrowLeft size={16} />
          Back to the concert
        </Link>
        <div className="auth-quote">
          <span className="eyebrow">South Cotabato Family Rondalla</span>
          <h1>
            Many strings.
            <br />
            <em>One family.</em>
          </h1>
          <p>{concert.title}</p>
        </div>
      </section>
      <section className="auth-panel">
        <Link className="mobile-back text-link" href="/">
          <ArrowLeft size={16} />
          Back to the concert
        </Link>
        <div className="auth-form-wrap">
          <span className="eyebrow">Welcome backstage</span>
          <h2>
            A little closer
            <br />
            to the music.
          </h2>
          <p>
            Sign-in preview for our concert community.
            <br />
            Organizers can explore the dashboard below.
          </p>
          <Button
            variant="outline"
            className="full-width google-button"
            aria-expanded={googleInfo}
            onClick={() => setGoogleInfo(!googleInfo)}
          >
            <span className="google-letter" aria-hidden="true">
              G
            </span>
            Continue with Google
          </Button>
          {googleInfo && (
            <div className="notice google-notice" role="status">
              <Info size={18} />
              <p>
                Google sign-in isn’t connected yet. You can explore the concert without an account,
                or use the organizer demo below. No Google information is collected.
              </p>
            </div>
          )}
          <div className="auth-divider">
            <span>ORGANIZER SIGN IN</span>
          </div>
          <form noValidate onSubmit={signIn}>
            {commonError && (
              <p role="alert" className="form-error-banner">
                {commonError}
              </p>
            )}
            <FormField
              label="Email address"
              id="email"
              type="email"
              autoComplete="username"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="password-input">
                <Input
                  id="password"
                  type={visible ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  aria-invalid={!!errors.password}
                  aria-describedby="password-error"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={visible ? 'Hide password' : 'Show password'}
                  aria-pressed={visible}
                  onClick={() => setVisible(!visible)}
                >
                  {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                </Button>
              </div>
              <p id="password-error" className="field-error">
                {errors.password}
              </p>
            </div>
            <Button disabled={busy} aria-busy={busy} className="full-width" type="submit">
              {busy ? 'Opening dashboard…' : 'Open organizer preview'}
              <ArrowRight size={16} />
            </Button>
          </form>
          <p className="privacy-note">Frontend preview only. Use your assigned demo login.</p>
          <p className="auth-footer">
            Just here for the music?{' '}
            <Link href="/">
              Explore the concert <ArrowUpRightSmall />
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
function ArrowUpRightSmall() {
  return <span aria-hidden="true">↗</span>;
}
