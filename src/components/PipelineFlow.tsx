import { useEffect, useRef } from 'react';

interface FlowParticle {
  progress: number;
  speed: number;
  alpha: number;
  segment: number;
}

export default function PipelineFlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: FlowParticle[] = [];
    const stages = 4;
    const stageWidth = width / stages;
    const centerY = height / 2;
    const nodeRadius = 6;

    const spawnParticle = () => {
      particles.push({
        progress: 0,
        speed: 0.003 + Math.random() * 0.002,
        alpha: 0,
        segment: 0,
      });
    };

    let spawnTimer = 0;
    let animationId: number;

    const drawNode = (x: number, y: number, label: string, color: string) => {
      // Glow
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 20);
      glow.addColorStop(0, color.replace('1)', '0.3)'));
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Core
      ctx.beginPath();
      ctx.arc(x, y, nodeRadius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // Label
      ctx.font = "500 11px 'Space Grotesk', sans-serif";
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y + 28);
    };

    const drawConnection = (x1: number, y1: number, x2: number, y2: number) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(0, 212, 170, 0.15)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw small dots along the line
      const steps = 10;
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const dx = x1 + (x2 - x1) * t;
        const dy = y1 + (y2 - y1) * t;
        ctx.beginPath();
        ctx.arc(dx, dy, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 170, 0.2)';
        ctx.fill();
      }
    };

    const drawPacket = (seg: number, prog: number, alpha: number) => {
      const x1 = seg * stageWidth + stageWidth * 0.5;
      const x2 = (seg + 1) * stageWidth + stageWidth * 0.5;
      const x = x1 + (x2 - x1) * prog;
      const y = centerY + Math.sin(prog * Math.PI) * 10;

      // Packet glow
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 12);
      glow.addColorStop(0, `rgba(0, 212, 170, ${alpha * 0.5})`);
      glow.addColorStop(1, 'rgba(0, 212, 170, 0)');
      ctx.beginPath();
      ctx.arc(x, y, 12, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Packet core
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 170, ${alpha})`;
      ctx.fill();
    };

    const stageLabels = ['Yellowstone\ngRPC', 'Normalized\nEvent', 'Batcher', 'PostgreSQL'];
    const stageColors = [
      'rgba(0, 212, 170, 1)',
      'rgba(0, 212, 170, 0.8)',
      'rgba(0, 212, 170, 0.8)',
      'rgba(0, 212, 170, 1)',
    ];

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);

      // Draw connections between stages
      for (let i = 0; i < stages - 1; i++) {
        const x1 = i * stageWidth + stageWidth * 0.5;
        const x2 = (i + 1) * stageWidth + stageWidth * 0.5;
        drawConnection(x1, centerY, x2, centerY);
      }

      // Draw stage nodes
      for (let i = 0; i < stages; i++) {
        const x = i * stageWidth + stageWidth * 0.5;
        drawNode(x, centerY, stageLabels[i].replace('\n', ' '), stageColors[i]);
      }

      // Spawn particles
      spawnTimer++;
      if (spawnTimer > 30) {
        spawnParticle();
        spawnTimer = 0;
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.progress += p.speed;

        if (p.progress >= 1) {
          p.progress = 0;
          p.segment++;
          if (p.segment >= stages - 1) {
            particles.splice(i, 1);
            continue;
          }
        }

        // Fade in at start of segment, fade out at end
        if (p.progress < 0.1) {
          p.alpha = p.progress / 0.1;
        } else if (p.progress > 0.8) {
          p.alpha = (1 - p.progress) / 0.2;
        } else {
          p.alpha = 1;
        }

        drawPacket(p.segment, p.progress, p.alpha);
      }
    };
    animate();

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      style={{
        width: '100%',
        height: '120px',
        background: 'rgba(0, 212, 170, 0.03)',
        borderRadius: '12px',
        border: '1px solid rgba(0, 212, 170, 0.08)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
}
