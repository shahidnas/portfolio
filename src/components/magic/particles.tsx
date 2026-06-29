'use client';

import { useCallback, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/hooks/use-media-query';

interface ParticlesProps {
  className?: string;
  quantity?: number;
  /** Particle colour as an "r,g,b" string base — alpha applied per particle. */
  staticity?: number;
  ease?: number;
  size?: number;
}

type Particle = {
  x: number;
  y: number;
  translateX: number;
  translateY: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  dx: number;
  dy: number;
  magnetism: number;
};

/**
 * Lightweight, dependency-free canvas particle field that subtly drifts and
 * reacts to the cursor. Respects reduced-motion and devicePixelRatio.
 */
export function Particles({
  className,
  quantity = 80,
  staticity = 50,
  ease = 50,
  size = 0.5,
}: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const canvasSize = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio : 1;
  const rafId = useRef<number>(0);
  const reducedMotion = usePrefersReducedMotion();

  const resizeCanvas = useCallback(() => {
    if (!canvasRef.current || !containerRef.current || !contextRef.current)
      return;
    canvasSize.current.w = containerRef.current.offsetWidth;
    canvasSize.current.h = containerRef.current.offsetHeight;
    canvasRef.current.width = canvasSize.current.w * dpr;
    canvasRef.current.height = canvasSize.current.h * dpr;
    canvasRef.current.style.width = `${canvasSize.current.w}px`;
    canvasRef.current.style.height = `${canvasSize.current.h}px`;
    contextRef.current.scale(dpr, dpr);
  }, [dpr]);

  const createParticle = useCallback((): Particle => {
    const w = canvasSize.current.w;
    const h = canvasSize.current.h;
    return {
      x: Math.floor(Math.random() * w),
      y: Math.floor(Math.random() * h),
      translateX: 0,
      translateY: 0,
      size: Math.floor(Math.random() * 2) + size,
      alpha: 0,
      targetAlpha: parseFloat((Math.random() * 0.6 + 0.1).toFixed(1)),
      dx: (Math.random() - 0.5) * 0.1,
      dy: (Math.random() - 0.5) * 0.1,
      magnetism: 0.1 + Math.random() * 4,
    };
  }, [size]);

  const drawParticle = useCallback(
    (particle: Particle) => {
      const ctx = contextRef.current;
      if (!ctx) return;
      const { x, y, translateX, translateY, size: s, alpha } = particle;
      ctx.translate(translateX, translateY);
      ctx.beginPath();
      ctx.arc(x, y, s, 0, 2 * Math.PI);
      ctx.fillStyle = `rgba(139, 92, 246, ${alpha})`;
      ctx.fill();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },
    [dpr],
  );

  const initCanvas = useCallback(() => {
    resizeCanvas();
    particles.current = Array.from({ length: quantity }, createParticle);
  }, [resizeCanvas, quantity, createParticle]);

  const animate = useCallback(() => {
    const ctx = contextRef.current;
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasSize.current.w, canvasSize.current.h);

    particles.current.forEach((particle) => {
      // fade toward target
      const edge = [
        particle.x + particle.translateX - particle.size,
        canvasSize.current.w - particle.x - particle.translateX - particle.size,
        particle.y + particle.translateY - particle.size,
        canvasSize.current.h - particle.y - particle.translateY - particle.size,
      ];
      const closest = Math.min(...edge);
      const remap = Math.max(0, Math.min(1, closest / 20));
      particle.alpha = remap >= 1 ? particle.targetAlpha : particle.targetAlpha * remap;

      particle.x += particle.dx;
      particle.y += particle.dy;
      particle.translateX +=
        (mouse.current.x / (staticity / particle.magnetism) -
          particle.translateX) /
        ease;
      particle.translateY +=
        (mouse.current.y / (staticity / particle.magnetism) -
          particle.translateY) /
        ease;

      // wrap around edges
      if (particle.x < -particle.size) particle.x = canvasSize.current.w + particle.size;
      if (particle.x > canvasSize.current.w + particle.size) particle.x = -particle.size;
      if (particle.y < -particle.size) particle.y = canvasSize.current.h + particle.size;
      if (particle.y > canvasSize.current.h + particle.size) particle.y = -particle.size;

      drawParticle(particle);
    });

    rafId.current = requestAnimationFrame(animate);
  }, [drawParticle, ease, staticity]);

  useEffect(() => {
    if (reducedMotion) return;
    if (canvasRef.current) {
      contextRef.current = canvasRef.current.getContext('2d');
    }
    initCanvas();
    animate();

    const handleResize = () => initCanvas();
    const handleMouse = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const { w, h } = canvasSize.current;
      const x = e.clientX - rect.left - w / 2;
      const y = e.clientY - rect.top - h / 2;
      const inside = x < w / 2 && x > -w / 2 && y < h / 2 && y > -h / 2;
      if (inside) {
        mouse.current.x = x;
        mouse.current.y = y;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouse);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouse);
      cancelAnimationFrame(rafId.current);
    };
  }, [animate, initCanvas, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      className={cn('pointer-events-none absolute inset-0', className)}
      aria-hidden
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
