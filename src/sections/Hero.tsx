import DataStreamParticles from '../components/DataStreamParticles';
import TerminalWindow from '../components/TerminalWindow';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center overflow-hidden"
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#0a0a0f',
        paddingBottom: '60px',
      }}
    >
      <DataStreamParticles />

      {/* Left accent line */}
      <div
        style={{
          position: 'absolute',
          left: '10vw',
          top: '25%',
          bottom: '25%',
          width: '1px',
          background: 'linear-gradient(to bottom, transparent, rgba(0, 212, 170, 0.25), transparent)',
        }}
      />

      <div
        className="relative z-10 flex flex-col xl:flex-row items-center"
        style={{ padding: '0 10vw', gap: '60px', width: '100%', maxWidth: '1400px', margin: '0 auto' }}
      >
        {/* Left: content */}
        <div className="flex flex-col justify-center" style={{ flex: '1 1 55%', maxWidth: '640px' }}>
          {/* Badge */}
          <div
            className="inline-flex items-center"
            style={{
              marginBottom: '24px',
              padding: '6px 14px',
              borderRadius: '6px',
              background: 'rgba(0, 212, 170, 0.08)',
              border: '1px solid rgba(0, 212, 170, 0.15)',
              width: 'fit-content',
            }}
          >
            <div
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#00d4aa',
                marginRight: '8px',
                boxShadow: '0 0 8px rgba(0, 212, 170, 0.5)',
              }}
            />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                fontWeight: 500,
                color: '#00d4aa',
                letterSpacing: '0.3px',
              }}
            >
              v0.1.0 — Open Source
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(42px, 6vw, 68px)',
              fontWeight: 700,
              lineHeight: 1.05,
              color: '#ffffff',
              marginBottom: '20px',
              letterSpacing: '-1.5px',
            }}
          >
            Solana Stream
            <br />
            <span style={{ color: '#00d4aa' }}>Processor</span>
          </h1>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.5)',
              maxWidth: '480px',
              marginBottom: '36px',
            }}
          >
            Reliability-first Rust pipeline for ingesting Yellowstone gRPC
            streams into PostgreSQL. Replayable, observable, idempotent.
          </p>

          <div className="flex items-center flex-wrap" style={{ gap: '12px' }}>
            <a
              href="https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor#quick-start"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center no-underline"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                fontWeight: 600,
                color: '#0a0a0f',
                backgroundColor: '#00d4aa',
                padding: '12px 22px',
                borderRadius: '8px',
                letterSpacing: '0.2px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#00e6b8';
                e.currentTarget.style.boxShadow = '0 0 24px rgba(0, 212, 170, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#00d4aa';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              Deploy in 5 Minutes
            </a>
            <a
              href="https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center no-underline"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                fontWeight: 500,
                color: 'rgba(255,255,255,0.6)',
                padding: '12px 22px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px' }}>
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              View on GitHub
            </a>
          </div>

          {/* Quick stats row */}
          <div
            className="flex items-center flex-wrap"
            style={{
              marginTop: '48px',
              gap: '32px',
              padding: '16px 20px',
              borderRadius: '8px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
              width: 'fit-content',
            }}
          >
            {[
              { value: '16.8K', label: 'events/sec' },
              { value: '<60ms', label: 'p95 latency' },
              { value: '0', label: 'visible duplicates' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '17px',
                    fontWeight: 600,
                    color: '#00d4aa',
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '11px',
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.35)',
                    letterSpacing: '0.3px',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: terminal */}
        <div
          className="hidden xl:flex"
          style={{
            flex: '1 1 45%',
            justifyContent: 'center',
            alignItems: 'center',
            maxWidth: '500px',
          }}
        >
          <TerminalWindow />
        </div>
      </div>
    </section>
  );
}
