import { useEffect, useRef, useState } from 'react';

const TERMINAL_LINES = [
  { text: '$ docker compose up -d postgres', color: 'rgba(255,255,255,0.5)' },
  { text: '[+] Running 2/2', color: 'rgba(0, 212, 170, 0.6)' },
  { text: ' \u2714 Container postgres  Started', color: 'rgba(0, 212, 170, 0.6)' },
  { text: '', color: 'transparent' },
  { text: '$ cargo run --release', color: 'rgba(255,255,255,0.5)' },
  { text: '   Compiling solana-yellowstone-stream-processor v0.1.0', color: 'rgba(255,255,255,0.3)' },
  { text: '    Finished release [optimized] target(s) in 12.4s', color: 'rgba(0, 212, 170, 0.5)' },
  { text: '     Running `target/release/solana-yellowstone-stream-processor`', color: 'rgba(255,255,255,0.3)' },
  { text: '', color: 'transparent' },
  { text: '[2025-06-06T14:32:01Z INFO ] Pipeline started', color: 'rgba(0, 212, 170, 0.5)' },
  { text: '[2025-06-06T14:32:01Z INFO ] Connected to Yellowstone gRPC', color: 'rgba(0, 212, 170, 0.5)' },
  { text: '[2025-06-06T14:32:02Z INFO ] Batch: 512 events, 23ms write', color: 'rgba(255,255,255,0.4)' },
  { text: '[2025-06-06T14:32:03Z INFO ] Batch: 1024 events, 31ms write', color: 'rgba(255,255,255,0.4)' },
  { text: '[2025-06-06T14:32:04Z INFO ] Batch: 1024 events, 28ms write', color: 'rgba(255,255,255,0.4)' },
  { text: '[2025-06-06T14:32:05Z INFO ] Slot 318492104 \u2192 persisted', color: 'rgba(0, 212, 170, 0.5)' },
  { text: '', color: 'transparent' },
  { text: '$ curl localhost:8080/metrics', color: 'rgba(255,255,255,0.5)' },
  { text: 'events_total 16847', color: 'rgba(0, 212, 170, 0.7)' },
  { text: 'avg_latency_ms 28', color: 'rgba(0, 212, 170, 0.7)' },
  { text: 'duplicates_total 0', color: 'rgba(0, 212, 170, 0.7)' },
];

const LINE_DELAY = 400;
const PAUSE_AT_END = 3000;
const PAUSE_AT_START = 500;

export default function TerminalWindow() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [cursorIdx, setCursorIdx] = useState(-1);
  const terminalRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const isActiveRef = useRef(true);

  useEffect(() => {
    isActiveRef.current = true;

    const scheduleLine = (index: number) => {
      if (!isActiveRef.current) return;

      if (index >= TERMINAL_LINES.length) {
        // End reached, pause then restart
        const restartTimer = window.setTimeout(() => {
          if (!isActiveRef.current) return;
          setVisibleCount(0);
          setCursorIdx(-1);
          const startTimer = window.setTimeout(() => {
            scheduleLine(0);
          }, PAUSE_AT_START);
          timersRef.current.push(startTimer);
        }, PAUSE_AT_END);
        timersRef.current.push(restartTimer);
        return;
      }

      const timer = window.setTimeout(() => {
        if (!isActiveRef.current) return;
        setVisibleCount(index + 1);
        setCursorIdx(index);

        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }

        scheduleLine(index + 1);
      }, LINE_DELAY);
      timersRef.current.push(timer);
    };

    // Initial start delay
    const initialTimer = window.setTimeout(() => {
      scheduleLine(0);
    }, PAUSE_AT_START);
    timersRef.current.push(initialTimer);

    return () => {
      isActiveRef.current = false;
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '480px',
        borderRadius: '10px',
        background: '#0d0d14',
        border: '1px solid rgba(255,255,255,0.08)',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 1px rgba(0, 212, 170, 0.1)',
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center"
        style={{
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.02)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          gap: '8px',
        }}
      >
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }} />
        <span
          style={{
            marginLeft: '10px',
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            fontWeight: 500,
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          surge — solana-yellowstone-stream-processor
        </span>
      </div>

      {/* Terminal content */}
      <div
        ref={terminalRef}
        className="terminal-body"
        style={{
          padding: '16px 18px',
          fontFamily: "'Menlo', 'Monaco', 'Courier New', monospace",
          fontSize: '12px',
          lineHeight: 1.7,
          height: '320px',
          overflow: 'hidden',
        }}
      >
        {TERMINAL_LINES.slice(0, visibleCount).map((line, i) => (
          <div key={i} style={{ color: line.color, minHeight: '1.7em' }}>
            {line.text}
            {i === cursorIdx && (
              <span
                className="terminal-cursor"
                style={{
                  display: 'inline-block',
                  width: '7px',
                  height: '14px',
                  background: '#00d4aa',
                  marginLeft: '2px',
                  verticalAlign: 'middle',
                }}
              />
            )}
          </div>
        ))}
        {visibleCount === 0 && (
          <div>
            <span
              className="terminal-cursor"
              style={{
                display: 'inline-block',
                width: '7px',
                height: '14px',
                background: '#00d4aa',
                verticalAlign: 'middle',
              }}
            />
          </div>
        )}
      </div>

      <style>{`
        .terminal-body {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .terminal-body::-webkit-scrollbar {
          display: none;
        }
        .terminal-cursor {
          animation: blink-cursor 1s step-end infinite;
        }
        @keyframes blink-cursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
