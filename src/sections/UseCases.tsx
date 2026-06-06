import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useCases = [
  {
    title: 'Token Launch Tracking',
    description:
      'Stream and store every Pump.fun trade in real-time. Detect new launches, track bonding curves, monitor migrations.',
    features: ['Real-time mint detection', 'Bonding curve analysis', 'Migration alerts'],
    cta: { text: 'See example', href: 'https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor#quick-start' },
  },
  {
    title: 'DEX Analytics Backend',
    description:
      'Build your own Dune. Ingest swaps from Raydium, Orca, Jupiter. Query via SQL. Replay for backtesting.',
    features: ['Multi-DEX support', 'SQL query interface', 'Historical replay'],
    cta: { text: 'Read docs', href: 'https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor/blob/main/docs/architecture.md' },
  },
  {
    title: 'Bot Data Layer',
    description:
      'Reliable ingestion for sniper and arbitrage bots. No duplicate trades. No lost events. Reconnect handling out of the box.',
    features: ['Zero data loss', 'Auto-reconnect', 'Bounded backpressure'],
    cta: { text: 'View benchmarks', href: 'https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor/blob/main/docs/benchmarks.md' },
  },
];

export default function UseCases() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = section.querySelectorAll('.uc-card');
    const tl = gsap.timeline({
      scrollTrigger: { trigger: section, start: 'top center', toggleActions: 'play none none reverse' },
    });
    tl.fromTo(cards, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' });
    return () => { tl.kill(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="use-cases"
      style={{ backgroundColor: '#0a0a0f', padding: '0 10vw 100px' }}
    >
      <div className="flex items-center" style={{ marginBottom: '16px', gap: '12px' }}>
        <div style={{ width: '24px', height: '1px', backgroundColor: 'rgba(0, 212, 170, 0.4)' }} />
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 500, color: '#00d4aa', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
          Use Cases
        </span>
      </div>
      <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.15, color: '#ffffff', marginBottom: '16px', letterSpacing: '-0.5px' }}>
        What you can build
      </h2>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', fontWeight: 400, lineHeight: 1.6, color: 'rgba(255,255,255,0.4)', maxWidth: '520px', marginBottom: '48px' }}>
        Not abstract features — concrete outcomes. Pick your use case and start building.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '16px' }}>
        {useCases.map((uc, i) => (
          <div
            key={i}
            className="uc-card flex flex-col"
            style={{ padding: '28px', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', transition: 'border-color 0.2s ease, transform 0.2s ease' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(0, 212, 170, 0.2)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '18px', fontWeight: 600, color: '#ffffff', marginBottom: '10px' }}>
              {uc.title}
            </h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 400, lineHeight: 1.6, color: 'rgba(255,255,255,0.45)', marginBottom: '16px', flex: 1 }}>
              {uc.description}
            </p>
            <div className="flex flex-wrap" style={{ gap: '6px', marginBottom: '20px' }}>
              {uc.features.map((f, j) => (
                <span key={j} style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 400, color: 'rgba(255,255,255,0.35)', padding: '3px 10px', borderRadius: '4px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  {f}
                </span>
              ))}
            </div>
            <a
              href={uc.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline inline-flex items-center"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 500, color: '#00d4aa', gap: '6px' }}
            >
              {uc.cta.text}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
