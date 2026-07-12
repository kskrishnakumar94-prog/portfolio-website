import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container" style={{ paddingTop: 96, textAlign: 'center' }}>
      <p className="eyebrow" style={{ justifyContent: 'center' }}>
        404
      </p>
      <h1 style={{ fontFamily: 'var(--font-display)', margin: '16px 0' }}>Page not found</h1>
      <Link to="/" className="btn btn--primary" style={{ display: 'inline-block', marginTop: 12 }}>
        Back to home
      </Link>
    </section>
  );
}
