import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@mantine/hooks';
import { useAppSelector } from '@/hooks/redux';

type GradientState =
  | 'sunny'
  | 'partly-cloudy'
  | 'cloudy'
  | 'rainy'
  | 'thunderstorm'
  | 'snowy'
  | 'foggy'
  | 'night';

type ParticleType = 'sunrays' | 'clouds' | 'rain' | 'storm' | 'snow' | 'fog' | 'stars';

const GRADIENTS: Record<GradientState, string> = {
  sunny: 'linear-gradient(155deg,#5C1500 0%,#3D2400 35%,#0A2E50 100%)',
  'partly-cloudy': 'linear-gradient(155deg,#0D2545 0%,#1A3860 45%,#142E50 100%)',
  cloudy: 'linear-gradient(155deg,#121E28 0%,#1E3040 55%,#1A2E38 100%)',
  rainy: 'linear-gradient(155deg,#0D2137 0%,#0E3560 50%,#063838 100%)',
  thunderstorm: 'linear-gradient(155deg,#0D0520 0%,#271059 50%,#3B1870 100%)',
  snowy: 'linear-gradient(155deg,#0A1E48 0%,#102858 45%,#0C2258 100%)',
  foggy: 'linear-gradient(155deg,#0E1820 0%,#182530 55%,#101E18 100%)',
  night: 'linear-gradient(155deg,#060316 0%,#1A1046 50%,#120833 100%)',
};

function wmoToGradientState(code: number | null, isDay: boolean): GradientState {
  if (!isDay) return 'night';
  if (code == null) return 'partly-cloudy';
  if (code === 0 || code === 1) return 'sunny';
  if (code === 2 || code === 3) return 'partly-cloudy';
  if (code === 45 || code === 48) return 'foggy';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rainy';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snowy';
  if (code >= 95) return 'thunderstorm';
  return 'partly-cloudy';
}

function gradientToParticleType(state: GradientState): ParticleType {
  switch (state) {
    case 'sunny': return 'sunrays';
    case 'partly-cloudy': return 'clouds';
    case 'cloudy': return 'clouds';
    case 'rainy': return 'rain';
    case 'thunderstorm': return 'storm';
    case 'snowy': return 'snow';
    case 'foggy': return 'fog';
    case 'night': return 'stars';
  }
}

// ---------------------------------------------------------------------------
// Particle definitions
// ---------------------------------------------------------------------------

type RainP   = { kind: 'rain';      x: number; y: number; len: number; spd: number; op: number };
type SnowP   = { kind: 'snow';      x: number; y: number; r: number;   spd: number; drift: number; angle: number; op: number };
type StarP   = { kind: 'star';      x: number; y: number; r: number;   ts: number;  to: number;    op: number };
type CloudP  = { kind: 'cloud';     x: number; y: number; sc: number;  spd: number; op: number };
type FogP    = { kind: 'fog';       x: number; y: number; w: number;   h: number;   spd: number; op: number };
type SunrayP = { kind: 'sunray';    angle: number; op: number };
type LightP  = { kind: 'lightning'; t: number };

type Particle = RainP | SnowP | StarP | CloudP | FogP | SunrayP | LightP;

function generateParticles(type: ParticleType, w: number, h: number): Particle[] {
  if (type === 'rain') {
    return Array.from({ length: 110 }, (): RainP => ({
      kind: 'rain',
      x: Math.random() * w,
      y: Math.random() * h,
      len: 12 + Math.random() * 18,
      spd: 9 + Math.random() * 8,
      op: 0.25 + Math.random() * 0.4,
    }));
  }
  if (type === 'snow') {
    return Array.from({ length: 75 }, (): SnowP => ({
      kind: 'snow',
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.5 + Math.random() * 3.5,
      spd: 0.5 + Math.random() * 1.2,
      drift: (Math.random() - 0.5) * 0.4,
      angle: Math.random() * Math.PI * 2,
      op: 0.5 + Math.random() * 0.5,
    }));
  }
  if (type === 'stars') {
    return Array.from({ length: 180 }, (): StarP => ({
      kind: 'star',
      x: Math.random() * w,
      y: Math.random() * h * 0.75,
      r: 0.4 + Math.random() * 1.4,
      ts: 0.015 + Math.random() * 0.04,
      to: Math.random() * Math.PI * 2,
      op: 0.4 + Math.random() * 0.6,
    }));
  }
  if (type === 'clouds') {
    return Array.from({ length: 6 }, (): CloudP => ({
      kind: 'cloud',
      x: Math.random() * w,
      y: 50 + Math.random() * 120,
      sc: 0.5 + Math.random() * 0.6,
      spd: 0.08 + Math.random() * 0.18,
      op: 0.07 + Math.random() * 0.07,
    }));
  }
  if (type === 'storm') {
    const rain: RainP[] = Array.from({ length: 80 }, (): RainP => ({
      kind: 'rain',
      x: Math.random() * w,
      y: Math.random() * h,
      len: 14 + Math.random() * 20,
      spd: 12 + Math.random() * 10,
      op: 0.3 + Math.random() * 0.4,
    }));
    return [{ kind: 'lightning', t: 0 } as LightP, ...rain];
  }
  if (type === 'fog') {
    return Array.from({ length: 22 }, (): FogP => ({
      kind: 'fog',
      x: Math.random() * w,
      y: Math.random() * h,
      w: 220 + Math.random() * 380,
      h: 70 + Math.random() * 120,
      spd: 0.08 + Math.random() * 0.18,
      op: 0.03 + Math.random() * 0.045,
    }));
  }
  if (type === 'sunrays') {
    return Array.from({ length: 8 }, (_, i): SunrayP => ({
      kind: 'sunray',
      angle: i * Math.PI / 4,
      op: 0.04 + Math.random() * 0.04,
    }));
  }
  return [];
}

function drawCloud(ctx: CanvasRenderingContext2D, cx: number, cy: number, w: number, h: number) {
  ctx.beginPath();
  ctx.ellipse(cx + w * 0.3, cy + h * 0.6, w * 0.3, h * 0.45, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + w * 0.5, cy + h * 0.35, w * 0.36, h * 0.52, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + w * 0.72, cy + h * 0.6, w * 0.26, h * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBolt(ctx: CanvasRenderingContext2D, x: number, y: number, spread: number, len: number) {
  ctx.strokeStyle = 'rgba(255,255,220,0.9)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y);
  let cx = x, cy = y;
  for (let i = 0; i < 8; i++) {
    cx += (Math.random() - 0.5) * spread;
    cy += len / 8;
    ctx.lineTo(cx, cy);
  }
  ctx.stroke();
}

interface AnimState {
  ptcls: Particle[];
  ptclType: ParticleType;
  tick: number;
  rafId: number;
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  cnv: HTMLCanvasElement,
  anim: AnimState,
) {
  ctx.clearRect(0, 0, cnv.width, cnv.height);
  anim.tick++;
  const { ptcls, ptclType, tick } = anim;

  if (ptclType === 'rain' || ptclType === 'storm') {
    ptcls.forEach((p) => {
      if (p.kind === 'rain') {
        ctx.globalAlpha = p.op;
        ctx.strokeStyle = 'rgba(190,220,255,0.8)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 1.5, p.y + p.len);
        ctx.stroke();
        p.y += p.spd;
        if (p.y > cnv.height) { p.y = -p.len; p.x = Math.random() * cnv.width; }
      } else if (p.kind === 'lightning') {
        p.t++;
        if (p.t % 110 < 4) {
          ctx.globalAlpha = (4 - p.t % 110) / 4 * 0.25;
          ctx.fillStyle = 'rgba(180,160,255,1)';
          ctx.fillRect(0, 0, cnv.width, cnv.height);
          if (p.t % 110 === 0) {
            drawBolt(ctx, cnv.width * (0.3 + Math.random() * 0.4), 0, 40, cnv.height * 0.55);
          }
        }
      }
    });
  } else if (ptclType === 'snow') {
    ptcls.forEach((p) => {
      if (p.kind !== 'snow') return;
      ctx.globalAlpha = p.op;
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.y += p.spd;
      p.x += Math.sin(tick * 0.025 + p.angle) * 0.5 + p.drift;
      if (p.y > cnv.height) { p.y = -p.r; p.x = Math.random() * cnv.width; }
      if (p.x < 0) p.x = cnv.width;
      if (p.x > cnv.width) p.x = 0;
    });
  } else if (ptclType === 'stars') {
    ptcls.forEach((p) => {
      if (p.kind !== 'star') return;
      const br = (Math.sin(tick * p.ts + p.to) + 1) / 2;
      ctx.globalAlpha = p.op * (0.4 + br * 0.6);
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (ptclType === 'clouds') {
    ptcls.forEach((p) => {
      if (p.kind !== 'cloud') return;
      ctx.globalAlpha = p.op;
      ctx.fillStyle = 'white';
      drawCloud(ctx, p.x, p.y, p.sc * 140, p.sc * 60);
      p.x += p.spd;
      if (p.x > cnv.width + 200) p.x = -200;
    });
  } else if (ptclType === 'fog') {
    ptcls.forEach((p) => {
      if (p.kind !== 'fog') return;
      ctx.globalAlpha = p.op * (0.85 + 0.15 * Math.sin(tick * 0.01));
      const gr = ctx.createRadialGradient(
        p.x + p.w / 2, p.y + p.h / 2, 0,
        p.x + p.w / 2, p.y + p.h / 2, p.w / 2,
      );
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      p.x += p.spd;
      if (p.x > cnv.width + p.w) p.x = -p.w;
    });
  } else if (ptclType === 'sunrays') {
    const rcx = cnv.width * 0.85, rcy = -60;
    ptcls.forEach((p, i) => {
      if (p.kind !== 'sunray') return;
      ctx.globalAlpha = p.op * (0.7 + 0.3 * Math.sin(tick * 0.012 + i));
      ctx.strokeStyle = 'rgba(255,220,100,0.6)';
      ctx.lineWidth = 60;
      ctx.beginPath();
      ctx.moveTo(rcx, rcy);
      ctx.lineTo(
        rcx + Math.cos(p.angle + tick * 0.002) * 700,
        rcy + Math.sin(p.angle + tick * 0.002) * 700,
      );
      ctx.stroke();
    });
  }
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function WeatherBackground() {
  const bgARef = useRef<HTMLDivElement>(null);
  const bgBRef = useRef<HTMLDivElement>(null);
  const cnvRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  const bgFlipRef = useRef(false);
  const animRef = useRef<AnimState>({
    ptcls: [],
    ptclType: 'clouds',
    tick: 0,
    rafId: 0,
  });

  const currentWeather = useAppSelector((s) => s.weather.current);

  const gradientState: GradientState = currentWeather != null
    ? wmoToGradientState(currentWeather.weatherCode, currentWeather.isDay)
    : 'partly-cloudy';

  // Apply gradient + update particles when weather state changes
  useEffect(() => {
    const bgA = bgARef.current;
    const bgB = bgBRef.current;
    if (!bgA || !bgB) return;

    const g = GRADIENTS[gradientState];
    if (!bgFlipRef.current) {
      bgB.style.background = g;
      bgA.style.opacity = '0';
      bgB.style.opacity = '1';
    } else {
      bgA.style.background = g;
      bgA.style.opacity = '1';
      bgB.style.opacity = '0';
    }
    bgFlipRef.current = !bgFlipRef.current;

    if (!reducedMotion) {
      const ptclType = gradientToParticleType(gradientState);
      const w = cnvRef.current?.width ?? window.innerWidth;
      const h = cnvRef.current?.height ?? window.innerHeight;
      animRef.current.ptcls = generateParticles(ptclType, w, h);
      animRef.current.ptclType = ptclType;
    }
  }, [gradientState, reducedMotion]);

  // Start animation loop
  useEffect(() => {
    if (reducedMotion) return;

    const cnv = cnvRef.current;
    if (!cnv) return;
    const ctx = cnv.getContext('2d');
    if (!ctx) return;

    function resize() {
      if (cnv) {
        cnv.width = window.innerWidth;
        cnv.height = window.innerHeight;
        // Regenerate particles with new dimensions
        const { ptclType } = animRef.current;
        animRef.current.ptcls = generateParticles(ptclType, cnv.width, cnv.height);
      }
    }
    window.addEventListener('resize', resize);
    resize();

    function loop() {
      if (cnv && ctx) drawFrame(ctx, cnv, animRef.current);
      animRef.current.rafId = requestAnimationFrame(loop);
    }
    animRef.current.rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animRef.current.rafId);
    };
  }, [reducedMotion]);

  return (
    <>
      <div
        ref={bgARef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          transition: 'opacity 1.1s ease',
          background: GRADIENTS['partly-cloudy'], // initial until first weather load
          pointerEvents: 'none',
        }}
      />
      <div
        ref={bgBRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          transition: 'opacity 1.1s ease',
          opacity: 0,
          pointerEvents: 'none',
        }}
      />
      {!reducedMotion && (
        <canvas
          ref={cnvRef}
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      )}
    </>
  );
}
