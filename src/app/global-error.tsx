'use client';

import { useEffect } from 'react';

/**
 * Global error boundary — catches errors in the root layout itself.
 * Must render its own <html>/<body> and stay dependency-free.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[app] global error', error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#09090f',
          color: '#fafafa',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center',
          padding: '1.5rem',
        }}
      >
        <div style={{ maxWidth: 480 }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0 }}>
            500 — Something broke
          </h1>
          <p style={{ color: '#a1a1aa', marginTop: '0.75rem' }}>
            A critical error occurred. Please try again.
          </p>
          <button
            onClick={reset}
            style={{
              marginTop: '1.5rem',
              padding: '0.75rem 1.5rem',
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              color: 'white',
              background: 'linear-gradient(to right, #8b5cf6, #ec4899)',
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
