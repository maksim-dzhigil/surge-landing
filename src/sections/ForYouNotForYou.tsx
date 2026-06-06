export default function ForYouNotForYou() {
  return (
    <section
      id="for-you"
      style={{ backgroundColor: '#0a0a0f', padding: '100px 10vw', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="flex items-center" style={{ marginBottom: '16px', gap: '12px' }}>
        <div style={{ width: '24px', height: '1px', backgroundColor: 'rgba(0, 212, 170, 0.4)' }} />
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 500, color: '#00d4aa', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Is This For You?</span>
      </div>
      <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.15, color: '#ffffff', marginBottom: '48px', letterSpacing: '-0.5px' }}>
        Honest fit check
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '16px' }}>
        {/* For you */}
        <div style={{ padding: '28px', borderRadius: '12px', background: 'rgba(0, 212, 170, 0.03)', border: '1px solid rgba(0, 212, 170, 0.1)' }}>
          <div className="flex items-center" style={{ gap: '8px', marginBottom: '20px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00d4aa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '15px', fontWeight: 600, color: '#00d4aa' }}>For you if</span>
          </div>
          <ul className="flex flex-col" style={{ gap: '12px', padding: 0, listStyle: 'none' }}>
            {[
              'You have a Yellowstone gRPC endpoint',
              'You want data in PostgreSQL',
              'You need reliability, not just speed',
              "You're building bots, indexers, or analytics",
            ].map((item, i) => (
              <li key={i} style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 400, color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Not for you */}
        <div style={{ padding: '28px', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center" style={{ gap: '8px', marginBottom: '20px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '15px', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>Not for you if</span>
          </div>
          <ul className="flex flex-col" style={{ gap: '12px', padding: 0, listStyle: 'none' }}>
            {[
              'You need a full-chain historical indexer',
              'You want a rich UI out of the box',
              'You want a managed API like Helius',
              'You need sub-millisecond HFT latency',
            ].map((item, i) => (
              <li key={i} style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 400, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
