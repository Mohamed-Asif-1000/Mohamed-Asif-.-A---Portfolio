"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const outerRingRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  // Track real mouse position
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  // Track where the outer ring currently is (lagging for smooth effect)
  const ringX = useRef(0);
  const ringY = useRef(0);

  useEffect(() => {
    // Only enable the custom cursor on fine pointers with motion allowed.
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!finePointer || reducedMotion) return;

    document.body.classList.add("cursor-enabled");

    const sparkColours = [
      "#a78bfa",
      "#7c3aed",
      "#34d399",
      "#60a5fa",
      "#c4b5fd",
    ];

    let frame = 0;

    function moveRing(x: number, y: number) {
      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
    }

    function animateRing() {
      const dx = mouseX.current - ringX.current;
      const dy = mouseY.current - ringY.current;

      // Stop the loop once the ring has caught up to the pointer.
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        ringX.current = mouseX.current;
        ringY.current = mouseY.current;
        moveRing(ringX.current, ringY.current);
        frame = 0;
        return;
      }

      ringX.current += dx * 0.12;
      ringY.current += dy * 0.12;
      moveRing(ringX.current, ringY.current);
      frame = requestAnimationFrame(animateRing);
    }

    function startRing() {
      if (!frame) frame = requestAnimationFrame(animateRing);
    }

    function onMouseMove(e: MouseEvent) {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      startRing();
    }

    function onMouseClick(e: MouseEvent) {
      for (let i = 0; i < 10; i++) {
        const spark = document.createElement("span");
        const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
        spark.className = "spark";
        spark.setAttribute("aria-hidden", "true");
        spark.style.cssText = `
          left: ${e.clientX}px;
          top: ${e.clientY}px;
          width: 4px;
          height: 4px;
          background: ${sparkColours[i % sparkColours.length]};
          --tx: ${Math.cos(angle) * (30 + Math.random() * 30)}px;
          --ty: ${Math.sin(angle) * (30 + Math.random() * 30)}px;
        `;
        document.body.appendChild(spark);
        window.setTimeout(() => spark.remove(), 600);
      }
    }

    // Event delegation so dynamically added controls also trigger the hover state.
    const INTERACTIVE =
      "a, button, [role='button'], input, textarea, select, label";
    function onMouseOver(e: MouseEvent) {
      const target = e.target as Element | null;
      if (target?.closest(INTERACTIVE)) {
        document.body.classList.add("cursor-hover");
      }
    }
    function onMouseOut(e: MouseEvent) {
      const target = e.target as Element | null;
      if (target?.closest(INTERACTIVE)) {
        document.body.classList.remove("cursor-hover");
      }
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("click", onMouseClick);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("click", onMouseClick);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      document.body.classList.remove("cursor-enabled", "cursor-hover");
    };
  }, []);

  return (
    <>
      {/* Outer ring - follows mouse slowly (hidden until enabled via CSS) */}
      <div id="cursor-outer" ref={outerRingRef} aria-hidden="true" />

      {/* Inner dot - follows mouse instantly (hidden until enabled via CSS) */}
      <div id="cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
