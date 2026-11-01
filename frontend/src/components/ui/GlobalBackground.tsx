"use client";

import { useEffect, useRef } from "react";

export default function GlobalBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const mousePosition = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Skip the canvas animation for visitors who prefer reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const drawingContext = canvas.getContext("2d")!;
    let animationid = 0;
    let running = true;

    function resizeCanvas() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function onMouseMove(e: MouseEvent) {
      mousePosition.current = { x: e.clientX, y: e.clientY };
    }

    // Move the pointer out of range so it stops repelling particles.
    function onMouseLeave() {
      mousePosition.current = { x: -9999, y: -9999 };
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      originalVx: number;
      originalVy: number;
      size: number;
      alpha: number;
      color: string;
    };

    const particles: Particle[] = [];
    const colours = [
      "rgba(124,58,237,",
      "rgba(52,211,153,",
      "rgba(96,165,250,",
    ];

    for (let i = 0; i < (window.innerWidth < 768 ? 35 : 70); i++) {
      const speedX = (Math.random() - 0.5) * 0.4;
      const speedY = (Math.random() - 0.5) * 0.4;
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: speedX,
        vy: speedY,
        originalVx: speedX,
        originalVy: speedY,
        size: 1 + Math.random() * 1.8,
        alpha: 0.25 + Math.random() * 0.45,
        color: colours[Math.floor(Math.random() * colours.length)],
      });
    }

    // Keep the original velocity so particles settle back after the pointer moves.
    const REPEL_RADIUS = 130;
    const REPEL_RADIUS_SQ = REPEL_RADIUS * REPEL_RADIUS;
    const LINK_RADIUS = 110;
    const LINK_RADIUS_SQ = LINK_RADIUS * LINK_RADIUS;
    const REPEL_POWER = 3.5;
    const RETURN_SPEED = 0.04;

    function drawFrame() {
      const width = canvas!.width;
      const height = canvas!.height;
      drawingContext.clearRect(0, 0, width, height);
      const mx = mousePosition.current.x;
      const my = mousePosition.current.y;

      particles.forEach((p) => {
        const dx = p.x - mx;
        const dy = p.y - my;
        const distSq = dx * dx + dy * dy;

        if (distSq < REPEL_RADIUS_SQ && distSq > 0) {
          const dist = Math.sqrt(distSq);
          const strength = (REPEL_RADIUS - dist) / REPEL_RADIUS;
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle) * strength * REPEL_POWER * 0.12;
          p.vy += Math.sin(angle) * strength * REPEL_POWER * 0.12;
        } else {
          p.vx += (p.originalVx - p.vx) * RETURN_SPEED;
          p.vy += (p.originalVy - p.vy) * RETURN_SPEED;
        }

        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 4) {
          p.vx = (p.vx / speed) * 4;
          p.vy = (p.vy / speed) * 4;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) {
          p.x = width;
        } else if (p.x > width) {
          p.x = 0;
        }
        if (p.y < 0) {
          p.y = height;
        } else if (p.y > height) {
          p.y = 0;
        }

        drawingContext.beginPath();
        drawingContext.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        drawingContext.fillStyle = p.color + p.alpha + ")";
        drawingContext.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < LINK_RADIUS_SQ) {
            const dist = Math.sqrt(distSq);
            const opacity = 0.05 * (1 - dist / LINK_RADIUS);
            drawingContext.beginPath();
            drawingContext.moveTo(particles[i].x, particles[i].y);
            drawingContext.lineTo(particles[j].x, particles[j].y);

            drawingContext.strokeStyle = `rgba(124,58,237,${opacity})`;
            drawingContext.lineWidth = 0.5;
            drawingContext.stroke();
          }
        }
      }
      if (running) animationid = requestAnimationFrame(drawFrame);
    }

    function onVisibilityChange() {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(animationid);
      } else if (!running) {
        running = true;
        drawFrame();
      }
    }

    document.addEventListener("visibilitychange", onVisibilityChange);
    drawFrame();

    return () => {
      running = false;
      cancelAnimationFrame(animationid);

      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <>
      {/* Decorative canvas sits behind the page content. */}
      <canvas id="bg-canvas" ref={canvasRef} aria-hidden="true" />

      {/* Soft color glows add depth behind the particle canvas. */}
      <div
        aria-hidden="true"
        className="aurora-blob aurora-one w-150 h-150 bg-violet-600"
        style={{ top: "10%", left: "-10%" }}
      />
      <div
        aria-hidden="true"
        className="aurora-blob aurora-two w-125 h-125 bg-emerald-400"
        style={{ top: "50%", right: "-10%" }}
      />
      <div
        aria-hidden="true"
        className="aurora-blob aurora-three w-100 h-100 bg-blue-500"
        style={{
          bottom: "10%",
          left: "30%",
        }}
      />
    </>
  );
}
