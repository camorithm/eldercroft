import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container container--narrow" style={{ textAlign: 'center' }}>
        <h1>Page not found</h1>
        <p>Sorry, we couldn&apos;t find that page.</p>
        <Link href="/" className="btn btn--primary">
          Back to the homepage
        </Link>
      </div>
    </section>
  )
}
