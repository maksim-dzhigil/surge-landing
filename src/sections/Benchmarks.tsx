import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  { value: '16.8K', unit: 'events/sec', detail: 'Sustained ingest, 1M events', highlight: true },
  { value: '28', unit: 'ms avg', detail: 'Batch write latency', highlight: true },
  { value: '141', unit: 'ms max', detail: 'Worst-case latency', highlight: false },
  { value: '0', unit: 'duplicates', detail: 'Across 1M events', highlight: true },
  { value: '~1', unit: 'ms overhead', detail: 'At 10% duplicate ratio', highlight: false },
  { value: '100%', unit: 'resume correct', detail: 'Verified via replay tests', highlight: true },
];

export default function Benchmarks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const items = section.querySelectorAll('.bench-item');
    const tl = gsap.timeline({
      scrollTrigger: { trigger: section, start: 'top center', toggleActions: 'play none none reverse' },
    });
    tl.fromTo(items, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' });
    return () => { tl.kill(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="benchmarks"
      style={{ backgroundColor: '#0a0a0f', padding: '100px 10vw', borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="flex items-center" style={{ marginBottom: '16px', gap: '12px' }}>
        <div style={{ width: '24px', height: '1px', backgroundColor: 'rgba(0, 212, 170, 0.4)' }} />
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 500, color: '#00d4aa', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Benchmarks</span>
      </div>
      <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, lineHeight: 1.15, color: '#ffffff', marginBottom: '16px', letterSpacing: '-0.5px' }}>
        Numbers that matter
      </h2>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', fontWeight: 400, lineHeight: 1.6, color: 'rgba(255,255,255,0.4)', maxWidth: '520px', marginBottom: '48px' }}>
        Measured on 1M events, release build. Reproducible with{' '}
        <code style={{ color: '#00d4aa', fontSize: '13px' }}>make bench</code>.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3" style={{ gap: '12px' }}>
        {metrics.map((m, i) => (
          <div
            key={i}
            className="bench-item flex flex-col"
            style={{
              padding: '24px',
              borderRadius: '10px',
              background: m.highlight ? 'rgba(0, 212, 170, 0.04)' : 'rgba(255,255,255,0.02)',
              border: m.highlight ? '1px solid rgba(0, 212, 170, 0.1)' : '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div className="flex items-baseline" style={{ gap: '8px', marginBottom: '6px' }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', fontWeight: 700, color: m.highlight ? '#00d4aa' : '#ffffff', letterSpacing: '-0.5px' }}>
                {m.value}
              </span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.5)' }}>{m.unit}</span>
            </div>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 400, color: 'rgba(255,255,255,0.35)' }}>{m.detail}</span>
          </div>
        ))}
      </div>

      <div
        className="flex items-center"
        style={{
          marginTop: '32px',
          padding: '16px 20px',
          borderRadius: '8px',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          width: 'fit-content',
        }}
      >
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 400, color: 'rgba(255,255,255,0.4)' }}>
          First production users onboarding —
          {' '}
          <a href="#early-access" className="no-underline" style={{ color: '#00d4aa', fontWeight: 500 }}>Join the beta</a>
        </span>
      </div>
    </section>
  );
}
