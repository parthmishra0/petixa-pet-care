'use client';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', color: '#1B1F45', margin: 0 }}>
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24 }}>
          <div>
            <p style={{ color: '#CF2B1A', fontWeight: 700, letterSpacing: 1, fontSize: 13 }}>ERROR 500</p>
            <h1 style={{ fontSize: 32, margin: '8px 0' }}>Something went wrong on our side</h1>
            <p style={{ color: '#4C5174' }}>Please try again in a moment.</p>
            <button onClick={reset} style={{ background: '#CF2B1A', color: '#fff', border: 0, borderRadius: 8, padding: '10px 20px', fontWeight: 600, marginTop: 12, cursor: 'pointer' }}>
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
