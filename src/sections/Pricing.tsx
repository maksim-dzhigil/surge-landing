import { useState } from 'react';
import { toast } from 'sonner';

export default function Pricing() {
  const [waitlistEmail, setWaitlistEmail] = useState('');

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail || !waitlistEmail.includes('@')) {
      toast.error('Please enter a valid email');
      return;
    }
    const existing = JSON.parse(localStorage.getItem('surge_cloud_waitlist') || '[]');
    if (existing.includes(waitlistEmail)) {
      toast.info('Already on the waitlist!');
      return;
    }
    existing.push(waitlistEmail);
    localStorage.setItem('surge_cloud_waitlist', JSON.stringify(existing));
    toast.success('Added to the waitlist!');
    setWaitlistEmail('');
  };

  return (
    <section
      id="pricing"
      style={{ backgroundColor: '#0d0d12', padding: '100px 10vw', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="flex items-center" style={{ marginBottom: '16px', gap: '12px' }}>
        <div style={{ width: '24px', height: '1px', backgroundColor: 'rgba(0, 212, 170, 0.4)' }} />
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 500, color: '#00d4aa', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Pricing</span>
      </div>
      <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.15, color: '#ffffff', marginBottom: '16px', letterSpacing: '-0.5px' }}>
        Free and open source. Cloud coming soon.
      </h2>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', fontWeight: 400, lineHeight: 1.6, color: 'rgba(255,255,255,0.4)', maxWidth: '520px', marginBottom: '48px' }}>
        Self-host today with zero vendor lock-in. Or join the waitlist for managed cloud.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '16px', maxWidth: '800px' }}>
        {/* Self-Hosted */}
        <div style={{ padding: '32px', borderRadius: '12px', background: 'rgba(0, 212, 170, 0.04)', border: '1px solid rgba(0, 212, 170, 0.15)' }}>
          <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '20px' }}>🆓</span>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '13px', fontWeight: 500, color: '#00d4aa', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Self-Hosted</span>
          </div>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', fontWeight: 700, color: '#ffffff', marginBottom: '20px' }}>Free forever</h3>
          <ul className="flex flex-col" style={{ gap: '10px', marginBottom: '28px', padding: 0, listStyle: 'none' }}>
            {['MIT/Apache-2.0 License', 'Zero vendor lock-in', 'Run on your own infra', 'PostgreSQL + REST API', 'Community support'].map((f, i) => (
              <li key={i} className="flex items-center" style={{ gap: '8px', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 400, color: 'rgba(255,255,255,0.6)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00d4aa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                {f}
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor#quick-start"
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline inline-flex items-center justify-center"
            style={{
              width: '100%', fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 600,
              color: '#0a0a0f', backgroundColor: '#00d4aa', padding: '12px', borderRadius: '8px',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#00e6b8'; e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 170, 0.3)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#00d4aa'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            Deploy with Docker
          </a>
          <span style={{ display: 'block', textAlign: 'center', fontFamily: "'Inter', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '8px' }}>
            5-minute setup
          </span>
        </div>

        {/* Managed Cloud */}
        <div style={{ padding: '32px', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <div className="flex items-center" style={{ gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '20px' }}>☁️</span>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Managed Cloud</span>
          </div>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', fontWeight: 700, color: '#ffffff', marginBottom: '20px' }}>Coming soon</h3>
          <ul className="flex flex-col" style={{ gap: '10px', marginBottom: '28px', padding: 0, listStyle: 'none' }}>
            {['Fully managed instances', '99.9% uptime SLA', 'Priority support', 'Custom connectors', 'No infra to maintain'].map((f, i) => (
              <li key={i} className="flex items-center" style={{ gap: '8px', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 400, color: 'rgba(255,255,255,0.6)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                {f}
              </li>
            ))}
          </ul>
          <form onSubmit={handleWaitlist} className="flex items-stretch" style={{ gap: '8px', width: '100%' }}>
            <input
              type="email"
              value={waitlistEmail}
              onChange={(e) => setWaitlistEmail(e.target.value)}
              placeholder="your@email.com"
              style={{
                flex: 1, fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#ffffff',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px', padding: '0 14px', outline: 'none', height: '42px',
                boxSizing: 'border-box', minWidth: 0,
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(0, 212, 170, 0.4)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            />
            <button
              type="submit"
              style={{
                fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 600,
                color: '#ffffff', background: 'rgba(255,255,255,0.08)', padding: '0 18px',
                borderRadius: '8px', border: '1px solid rgba(255,255,255,0.12)',
                cursor: 'pointer', whiteSpace: 'nowrap', height: '42px',
                boxSizing: 'border-box',
              }}
            >
              Join Waitlist
            </button>
          </form>
          <span style={{ display: 'block', textAlign: 'center', fontFamily: "'Inter', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '8px' }}>
            Launching Q3 2026
          </span>
        </div>
      </div>
    </section>
  );
}
