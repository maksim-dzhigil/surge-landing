import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PipelineFlow from '../components/PipelineFlow';

gsap.registerPlugin(ScrollTrigger);

const crates = [
  {
    name: 'app',
    description: 'Config, HTTP endpoints, telemetry, shutdown orchestration',
    details: ['/healthz', '/readyz', '/status', '/metrics'],
  },
  {
    name: 'stream',
    description: 'Replay source, Yellowstone gRPC producer, batcher, pipeline',
    details: ['JSONL replay', 'gRPC ingest', 'bounded channels', 'reconnect backoff'],
  },
  {
    name: 'storage',
    description: 'PostgreSQL writer, cursor store, slot-state store, migrations',
    details: ['idempotent writes', 'cursor tracking', 'slot-state SQL', 'migrations'],
  },
  {
    name: 'domain',
    description: 'Normalized event model and stable event identity',
    details: ['stable event_id', 'canonical hashing', 'versioned identity'],
  },
];

export default function Architecture() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = section.querySelectorAll('.crate-item');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top center',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      items,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="architecture"
      style={{
        backgroundColor: '#0d0d12',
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
          Architecture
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
          letterSpacing: '-0.5px',
        }}
      >
        Data flows in. Events persist out.
      </h2>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '15px',
          fontWeight: 400,
          lineHeight: 1.6,
          color: 'rgba(255,255,255,0.4)',
          maxWidth: '520px',
          marginBottom: '40px',
        }}
      >
        Four purpose-built crates. Each handles one concern. No monolith, no
        hidden coupling. Read the code, understand the system.
      </p>

      {/* Pipeline flow visualization */}
      <div style={{ marginBottom: '40px' }}>
        <PipelineFlow />
      </div>

      {/* Crate cards */}
      <div
        className="grid grid-cols-1 md:grid-cols-2"
        style={{ gap: '16px' }}
      >
        {crates.map((crate, i) => (
          <div
            key={i}
            className="crate-item flex flex-col"
            style={{
              padding: '24px',
              borderRadius: '10px',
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
            <div className="flex items-center" style={{ marginBottom: '10px', gap: '10px' }}>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#00d4aa',
                  letterSpacing: '0.5px',
                  textTransform: 'lowercase',
                }}
              >
                crates/{crate.name}
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '13px',
                fontWeight: 400,
                lineHeight: 1.5,
                color: 'rgba(255,255,255,0.5)',
                marginBottom: '12px',
              }}
            >
              {crate.description}
            </p>
            <div className="flex flex-wrap" style={{ gap: '6px' }}>
              {crate.details.map((d, j) => (
                <span
                  key={j}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '11px',
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.35)',
                    padding: '3px 10px',
                    borderRadius: '4px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
