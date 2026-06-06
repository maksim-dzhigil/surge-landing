import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00d4aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
      </svg>
    ),
    title: 'Replayable',
    description:
      'Test the entire pipeline locally with JSONL fixtures. No live provider needed. Reproduce any failure scenario on your machine.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00d4aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'Observable',
    description:
      'Prometheus-compatible metrics, HTTP health/readiness endpoints, and structured telemetry. Know exactly what your pipeline is doing.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00d4aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Idempotent',
    description:
      'Stable event IDs with ON CONFLICT DO NOTHING. Redelivered events are invisible duplicates. Crash and reconnect safely, every time.',
  },
];

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll('.feature-card');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      cards,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out' }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      style={{
        backgroundColor: '#0a0a0f',
        padding: '120px 10vw',
      }}
    >
      {/* Section label */}
      <div
        className="flex items-center"
        style={{ marginBottom: '16px', gap: '12px' }}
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
          Why Surge
        </span>
      </div>

      <h2
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 'clamp(28px, 4vw, 40px)',
          fontWeight: 700,
          lineHeight: 1.15,
          color: '#ffffff',
          marginBottom: '16px',
          maxWidth: '500px',
          letterSpacing: '-0.5px',
        }}
      >
        Built for teams that can't lose data
      </h2>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '15px',
          fontWeight: 400,
          lineHeight: 1.6,
          color: 'rgba(255,255,255,0.4)',
          maxWidth: '520px',
          marginBottom: '60px',
        }}
      >
        Yellowstone gRPC gives you the stream. Teams still need to solve
        reconnects, duplicates, cursor safety, and backpressure. We treat those
        as first-class concerns.
      </p>

      <div
        className="grid grid-cols-1 md:grid-cols-3"
        style={{ gap: '20px' }}
      >
        {features.map((f, i) => (
          <div
            key={i}
            className="feature-card flex flex-col"
            style={{
              padding: '28px',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
              transition: 'border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 212, 170, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
            }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: 'rgba(0, 212, 170, 0.08)',
                marginBottom: '20px',
              }}
            >
              {f.icon}
            </div>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '18px',
                fontWeight: 600,
                color: '#ffffff',
                marginBottom: '10px',
              }}
            >
              {f.title}
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '13px',
                fontWeight: 400,
                lineHeight: 1.6,
                color: 'rgba(255,255,255,0.4)',
              }}
            >
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
