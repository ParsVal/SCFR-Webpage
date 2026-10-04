import Link from 'next/link';
export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">South Cotabato Family Rondalla</p>
      <h1>A little off-key.</h1>
      <p>We couldn’t find that page.</p>
      <Link href="/" className="button">
        Return home
      </Link>
    </main>
  );
}
