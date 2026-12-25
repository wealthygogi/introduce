import { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './Snowfall.css';

type Flake = { x: number; y: number; r: number; speed: number; drift: number; phase: number; opacity: number };

const SNOW_THEMES: Record<string, true> = { christmas: true, newyear: true, winter: true };

export default function Snowfall() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!SNOW_THEMES[theme]) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let running = true;
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];

    const seed = () => {
      const small = Math.min(width, height) < 700;
      const count = Math.min(small ? 70 : 160, Math.floor((width * height) / 14000));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1 + Math.random() * 2.6,
        speed: 0.4 + Math.random() * 1.1,
        drift: 0.3 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.35 + Math.random() * 0.55,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const tick = (t: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#ffffff';
      for (const f of flakes) {
        f.y += f.speed;
        f.x += Math.sin(t / 1600 + f.phase) * f.drift * 0.4;
        if (f.y > height + 4) { f.y = -4; f.x = Math.random() * width; }
        if (f.x > width + 4) f.x = -4;
        else if (f.x < -4) f.x = width + 4;
        ctx.globalAlpha = f.opacity;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [theme]);

  if (!SNOW_THEMES[theme]) return null;
  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
}
