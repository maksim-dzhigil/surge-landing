import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface StreamLine {
  y: number;
  speed: number;
  particles: Particle[];
  spawnTimer: number;
}

export default function DataStreamParticles() {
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
      ctx.scale(dpr, dpr);
    };
    resize();

    const lines: StreamLine[] = [];
    const numLines = 8;

    for (let i = 0; i < numLines; i++) {
      lines.push({
        y: (height / (numLines + 1)) * (i + 1) + (Math.random() - 0.5) * 40,
        speed: 1.5 + Math.random() * 2.5,
        particles: [],
        spawnTimer: Math.random() * 60,
      });
    }

    let animationId: number;

    const spawnParticle = (line: StreamLine) => {
      const maxLife = 120 + Math.random() * 180;
      line.particles.push({
        x: -10,
        y: line.y + (Math.random() - 0.5) * 8,
        vx: line.speed + Math.random() * 1.5,
        vy: (Math.random() - 0.5) * 0.3,
        size: 1 + Math.random() * 2,
        alpha: 0,
        life: 0,
        maxLife,
      });
    };

    const drawConnector = (p1: Particle, p2: Particle) => {
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 80) return;

      const alpha = (1 - dist / 80) * Math.min(p1.alpha, p2.alpha) * 0.3;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(0, 212, 170, ${alpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    };

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);

      // Draw subtle horizontal lane lines
      for (const line of lines) {
        ctx.beginPath();
        ctx.moveTo(0, line.y);
        ctx.lineTo(width, line.y);
        ctx.strokeStyle = 'rgba(0, 212, 170, 0.03)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (const line of lines) {
        line.spawnTimer--;
        if (line.spawnTimer <= 0) {
          spawnParticle(line);
          line.spawnTimer = 15 + Math.random() * 30;
        }

        for (let i = line.particles.length - 1; i >= 0; i--) {
          const p = line.particles[i];
          p.life++;
          p.x += p.vx;
          p.y += p.vy + Math.sin(p.life * 0.05) * 0.2;

          if (p.life < 20) {
            p.alpha = p.life / 20;
          } else if (p.life > p.maxLife - 40) {
            p.alpha = (p.maxLife - p.life) / 40;
          } else {
            p.alpha = 1;
          }

          if (p.life >= p.maxLife || p.x > width + 20) {
            line.particles.splice(i, 1);
            continue;
          }

          // Draw particle glow
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
          gradient.addColorStop(0, `rgba(0, 212, 170, ${p.alpha * 0.4})`);
          gradient.addColorStop(1, 'rgba(0, 212, 170, 0)');
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();

          // Draw particle core
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 212, 170, ${p.alpha * 0.8})`;
          ctx.fill();
        }
      }

      // Draw connectors between nearby particles
      const allParticles: Particle[] = [];
      for (const line of lines) {
        allParticles.push(...line.particles);
      }
      for (let i = 0; i < allParticles.length; i++) {
        for (let j = i + 1; j < allParticles.length; j++) {
          drawConnector(allParticles[i], allParticles[j]);
        }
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
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
