import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Connect to Yellowstone gRPC',
    description: 'Any provider — Triton, Helius, QuickNode, or your own node. One env var.',
    details: ['gRPC streaming', 'Any provider', 'One-line config'],
  },
  {
    num: '02',
    title: 'We handle the hard parts',
    description: 'Reconnect backoff, deduplication, cursor tracking, backpressure — all built-in.',
    details: ['Auto-reconnect', 'Zero duplicates', 'Bounded memory', 'Prometheus metrics'],
  },
  {
    num: '03',
    title: 'Query your data',
    description: 'Events land in PostgreSQL. Query via SQL directly or build a REST API on top.',
    details: ['PostgreSQL storage', 'SQL queries', 'REST API ready', 'Replayable'],
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const items = section.querySelectorAll('.hiw-step');
    const arrows = section.querySelectorAll('.hiw-arrow');
    const tl = gsap.timeline({
      scrollTrigger: { trigger: section, start: 'top center', toggleActions: 'play none none reverse' },
    });
    tl.fromTo(items, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power3.out' })
      .fromTo(arrows, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.1, ease: 'back.out' }, '-=0.6');
    return () => { tl.kill(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      style={{ backgroundColor: '#0d0d12', padding: '100px 10vw', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="flex items-center" style={{ marginBottom: '16px', gap: '12px' }}>
        <div style={{ width: '24px', height: '1px', backgroundColor: 'rgba(0, 212, 170, 0.4)' }} />
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 500, color: '#00d4aa', letterSpacing: '1.5px', textTransform: 'uppercase' }}>How It Works</span>
      </div>
      <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.15, color: '#ffffff', marginBottom: '16px', letterSpacing: '-0.5px' }}>
        Three steps to production data
      </h2>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', fontWeight: 400, lineHeight: 1.6, color: 'rgba(255,255,255,0.4)', maxWidth: '520px', marginBottom: '56px' }}>
        No complex setup. No hidden configuration. Connect, run, query.
      </p>

      <div className="flex flex-col md:flex-row" style={{ gap: '0', alignItems: 'stretch' }}>
        {steps.map((step, i) => (
          <div key={i} className="flex items-stretch" style={{ flex: 1 }}>
            <div
              className="hiw-step flex flex-col"
              style={{ padding: '24px', borderRadius: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', flex: 1 }}
            >
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '32px', fontWeight: 700, color: 'rgba(0, 212, 170, 0.15)', marginBottom: '12px', lineHeight: 1 }}>{step.num}</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '17px', fontWeight: 600, color: '#ffffff', marginBottom: '8px' }}>{step.title}</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 400, lineHeight: 1.6, color: 'rgba(255,255,255,0.45)', marginBottom: '14px', flex: 1 }}>{step.description}</p>
              <div className="flex flex-wrap" style={{ gap: '6px' }}>
                {step.details.map((d, j) => (
                  <span key={j} style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 400, color: 'rgba(255,255,255,0.35)', padding: '3px 10px', borderRadius: '4px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>{d}</span>
                ))}
              </div>
            </div>
            {i < steps.length - 1 && (
              <div className="hiw-arrow hidden md:flex items-center justify-center" style={{ width: '48px', flexShrink: 0 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(0, 212, 170, 0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
