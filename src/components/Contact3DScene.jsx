"use client";

import { useEffect, useRef } from "react";

const MERIDIANS = [0, 30, 60, 90, 120, 150];
const LATITUDES = [
  { offset: -54, scale: 0.72, opacity: 0.28 },
  { offset: -28, scale: 0.94, opacity: 0.36 },
  { offset: 0, scale: 1.0, opacity: 0.48 },
  { offset: 28, scale: 0.94, opacity: 0.36 },
  { offset: 54, scale: 0.72, opacity: 0.28 },
];

const STARS = [
  { top: "14%", left: "18%", size: 2, opacity: 0.55 },
  { top: "22%", left: "78%", size: 2.5, opacity: 0.65 },
  { top: "31%", left: "12%", size: 1.5, opacity: 0.4 },
  { top: "38%", left: "86%", size: 2, opacity: 0.5 },
  { top: "52%", left: "10%", size: 2, opacity: 0.45 },
  { top: "59%", left: "82%", size: 1.5, opacity: 0.4 },
  { top: "68%", left: "24%", size: 2.5, opacity: 0.55 },
  { top: "74%", left: "72%", size: 2, opacity: 0.45 },
  { top: "18%", left: "48%", size: 1.5, opacity: 0.35 },
  { top: "45%", left: "66%", size: 1.5, opacity: 0.35 },
  { top: "27%", left: "34%", size: 1.5, opacity: 0.4 },
  { top: "64%", left: "58%", size: 1.5, opacity: 0.45 },
];

/**
 * Interactive 360-Degree 3D Global Atelier Sculpture (pure CSS-3D transforms).
 * Guaranteed crisp rendering with zero WebGL context-loss or GPU clipping issues.
 */
export default function Contact3DScene() {
  const stageRef = useRef(null);
  const sphereRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const sphere = sphereRef.current;
    const ring1 = ring1Ref.current;
    const ring2 = ring2Ref.current;
    if (!stage || !sphere || !ring1 || !ring2) return;

    let animId = null;
    let disposed = false;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = -20;
    let targetRotX = 14;
    let currRotY = -20;
    let currRotX = 14;
    let lastTime = performance.now();
    let elapsed = 0;

    const onDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotY += dx * 0.55;
      targetRotX = Math.max(-55, Math.min(55, targetRotX - dy * 0.4));
    };

    const onUp = () => {
      isDragging = false;
    };

    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);

    const tick = (now) => {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!isDragging) {
        targetRotY += dt * 16;
      }

      const lerp = 1 - Math.pow(1 - 0.1, dt * 60);
      currRotY += (targetRotY - currRotY) * lerp;
      currRotX += (targetRotX - currRotX) * lerp;

      const floatY = Math.sin(elapsed * 1.25) * 7;
      sphere.style.transform = `translate3d(0, ${floatY}px, 0) rotateX(${currRotX}deg) rotateY(${currRotY}deg)`;
      ring1.style.transform = `translate3d(-50%, -50%, 0) translateY(${floatY * 0.7}px) rotateX(68deg) rotateY(-18deg) rotateZ(${elapsed * 22 + currRotY * 0.35}deg)`;
      ring2.style.transform = `translate3d(-50%, -50%, 0) translateY(${floatY * 0.7}px) rotateX(112deg) rotateY(26deg) rotateZ(${-elapsed * 16 - currRotY * 0.25}deg)`;

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      if (animId !== null) cancelAnimationFrame(animId);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      title="Drag to spin 3D Global Atelier"
      className="cursor-grab active:cursor-grabbing touch-pan-y select-none"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "920px",
        paddingBottom: "38px",
      }}
    >
      {/* Subtle ambient stardust */}
      {STARS.map((s, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="pointer-events-none rounded-full"
          style={{
            position: "absolute",
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: "#FFFFFF",
            opacity: s.opacity,
            boxShadow: "0 0 6px rgba(255,255,255,0.65)",
          }}
        />
      ))}

      {/* Soft halo behind the globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none"
        style={{
          position: "relative",
          width: "280px",
          height: "280px",
          maxWidth: "82%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "220px",
            height: "220px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(220,38,38,0.42) 0%, rgba(155,18,24,0.18) 45%, transparent 72%)",
          }}
        />

        {/* Luminous solid inner core sphere */}
        <div
          style={{
            position: "absolute",
            width: "148px",
            height: "148px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 32% 28%, #DC2626 0%, #7F1D1D 38%, #2B0709 72%, #0A0A0C 100%)",
            boxShadow:
              "inset -16px -18px 34px rgba(0,0,0,0.65), inset 10px 10px 26px rgba(254,202,202,0.28), 0 0 42px rgba(155,18,24,0.45)",
            border: "1px solid rgba(254,226,226,0.22)",
          }}
        />

        {/* True 3D wireframe globe (meridians + latitudes) */}
        <div
          ref={sphereRef}
          style={{
            position: "absolute",
            width: "164px",
            height: "164px",
            transformStyle: "preserve-3d",
          }}
        >
          {MERIDIANS.map((deg) => (
            <div
              key={deg}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "9999px",
                border: "1px solid rgba(254,226,226,0.34)",
                transform: `rotateY(${deg}deg)`,
              }}
            />
          ))}
          {LATITUDES.map((lat, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "9999px",
                border: "1px solid rgba(255,255,255,0.42)",
                opacity: lat.opacity,
                transform: `translateY(${lat.offset}px) rotateX(90deg) scale(${lat.scale})`,
              }}
            />
          ))}
        </div>

        {/* Interlocking Orbital Ring 1 (Platinum) */}
        <div
          ref={ring1Ref}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "248px",
            height: "248px",
            borderRadius: "9999px",
            border: "2px solid rgba(255,255,255,0.72)",
            boxShadow: "0 0 14px rgba(255,255,255,0.22)",
            transformStyle: "preserve-3d",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: "-5px",
              left: "50%",
              width: "10px",
              height: "10px",
              marginLeft: "-5px",
              borderRadius: "9999px",
              backgroundColor: "#FFFFFF",
              boxShadow: "0 0 14px #FFFFFF, 0 0 26px rgba(255,255,255,0.75)",
            }}
          />
          <span
            style={{
              position: "absolute",
              bottom: "-4px",
              left: "50%",
              width: "8px",
              height: "8px",
              marginLeft: "-4px",
              borderRadius: "9999px",
              backgroundColor: "#FECACA",
              boxShadow: "0 0 12px rgba(252,165,165,0.9)",
            }}
          />
        </div>

        {/* Interlocking Orbital Ring 2 (Crimson) */}
        <div
          ref={ring2Ref}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "276px",
            height: "276px",
            borderRadius: "9999px",
            border: "1.5px solid rgba(248,113,113,0.75)",
            boxShadow: "0 0 12px rgba(220,38,38,0.28)",
            transformStyle: "preserve-3d",
          }}
        >
          <span
            style={{
              position: "absolute",
              right: "-5px",
              top: "50%",
              width: "9px",
              height: "9px",
              marginTop: "-4.5px",
              borderRadius: "9999px",
              backgroundColor: "#FCA5A5",
              boxShadow: "0 0 14px rgba(248,113,113,0.95)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
