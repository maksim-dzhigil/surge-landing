import { useState } from 'react';
import { toast } from 'sonner';

export default function EarlyAccess() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Something went wrong. Please try again.');
        return;
      }

      setSubmitted(true);
      toast.success('You are on the list! We will be in touch soon.');
      setEmail('');
    } catch {
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="early-access"
      style={{
        backgroundColor: '#0d0d12',
        padding: '100px 10vw',
        borderTop: '1px solid rgba(0, 212, 170, 0.06)',
      }}
    >
      <div
        className="flex flex-col items-center text-center"
        style={{
          maxWidth: '560px',
          margin: '0 auto',
        }}
      >
        {/* Label */}
        <div
          className="flex items-center"
          style={{ marginBottom: '20px', gap: '12px' }}
        >
          <div
            style={{
              width: '24px',
              height: '1px',
              backgroundColor: 'rgba(0, 212, 170, 0.4)',
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              fontWeight: 500,
              color: '#00d4aa',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}
          >
            Early Access
          </span>
          <div
            style={{
              width: '24px',
              height: '1px',
              backgroundColor: 'rgba(0, 212, 170, 0.4)',
            }}
          />
        </div>

        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 700,
            lineHeight: 1.15,
            color: '#ffffff',
            marginBottom: '16px',
            letterSpacing: '-0.5px',
          }}
        >
          Be the first to try it
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '15px',
            fontWeight: 400,
            lineHeight: 1.6,
            color: 'rgba(255,255,255,0.4)',
            marginBottom: '36px',
          }}
        >
          We are rolling out beta access to teams building on Solana.
          Leave your email and we will reach out with early access
          instructions.
        </p>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row"
            style={{ gap: '10px', width: '100%', maxWidth: '440px' }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              disabled={loading}
              style={{
                flex: 1,
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                fontWeight: 400,
                color: '#ffffff',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                padding: '12px 16px',
                outline: 'none',
                transition: 'border-color 0.2s ease',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 212, 170, 0.4)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                fontWeight: 600,
                color: '#0a0a0f',
                backgroundColor: '#00d4aa',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                cursor: loading ? 'wait' : 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.backgroundColor = '#00e6b8';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 170, 0.3)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#00d4aa';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {loading ? 'Saving...' : 'Get Early Access'}
            </button>
          </form>
        ) : (
          <div
            className="flex flex-col items-center"
            style={{ gap: '12px' }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'rgba(0, 212, 170, 0.1)',
                border: '1px solid rgba(0, 212, 170, 0.2)',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#00d4aa"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                fontWeight: 500,
                color: '#00d4aa',
              }}
            >
              You are on the list!
            </span>
            <button
              onClick={() => setSubmitted(false)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                fontWeight: 400,
                color: 'rgba(255,255,255,0.35)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Add another email
            </button>
          </div>
        )}

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            fontWeight: 400,
            color: 'rgba(255,255,255,0.2)',
            marginTop: '16px',
          }}
        >
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
