"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Interactive 360-Degree 3D Global Atelier Sculpture for the Contact Section.
 * Includes safe WebGL lifecycle management (context cleanup, resize redraw)
 * and a crisp animated orbital SVG fallback if WebGL is unavailable or lost.
 */
export default function Contact3DScene() {
  const containerRef = useRef(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = null;
    let renderer = null;
    let disposed = false;

    try {
      const rect = container.getBoundingClientRect();
      const width = Math.max(Math.round(rect.width || container.clientWidth || 420), 200);
      const height = Math.max(Math.round(rect.height || container.clientHeight || 540), 200);

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 6.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
      });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;

      const domEl = renderer.domElement;
      domEl.style.width = "100%";
      domEl.style.height = "100%";
      domEl.style.display = "block";

      const onContextLost = (e) => {
        e.preventDefault();
        if (!disposed) setWebglUnavailable(true);
      };
      const onContextRestored = () => {
        if (!disposed) setWebglUnavailable(false);
      };
      domEl.addEventListener("webglcontextlost", onContextLost, false);
      domEl.addEventListener("webglcontextrestored", onContextRestored, false);

      container.innerHTML = "";
      container.appendChild(domEl);

      // Studio Crimson & Platinum Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 4.4);
      keyLight.position.set(5, 6, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xfca5a5, 3.4);
      rimLight.position.set(-5, -4, 3);
      scene.add(rimLight);

      const topSpot = new THREE.PointLight(0xffffff, 22, 18);
      topSpot.position.set(0, 4, 3);
      scene.add(topSpot);

      const masterGroup = new THREE.Group();
      masterGroup.position.y = 0.18;
      scene.add(masterGroup);

      // 1. Faceted Obsidian-Crimson Core
      const coreGeo = new THREE.IcosahedronGeometry(0.92, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x26090c,
        metalness: 0.85,
        roughness: 0.18,
        flatShading: true,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      masterGroup.add(coreMesh);

      // 2. Crisp Platinum-Rose Geodesic Globe Lattice
      const globeGeo = new THREE.IcosahedronGeometry(1.36, 2);
      const globeMat = new THREE.MeshBasicMaterial({
        color: 0xfee2e2,
        wireframe: true,
        transparent: true,
        opacity: 0.34,
      });
      const globeMesh = new THREE.Mesh(globeGeo, globeMat);
      masterGroup.add(globeMesh);

      // 3. Interlocking Platinum & Crimson Orbital Rings
      const ringMatBright = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.9,
        roughness: 0.15,
      });

      const ringMatAccent = new THREE.MeshStandardMaterial({
        color: 0xe11d48,
        metalness: 0.78,
        roughness: 0.2,
      });

      const ring1Geo = new THREE.TorusGeometry(1.7, 0.028, 14, 72);
      const ring1 = new THREE.Mesh(ring1Geo, ringMatBright);
      ring1.rotation.x = Math.PI * 0.35;
      ring1.rotation.y = Math.PI * 0.15;
      masterGroup.add(ring1);

      const ring2Geo = new THREE.TorusGeometry(1.96, 0.022, 12, 72);
      const ring2 = new THREE.Mesh(ring2Geo, ringMatAccent);
      ring2.rotation.x = -Math.PI * 0.28;
      ring2.rotation.z = Math.PI * 0.22;
      masterGroup.add(ring2);

      // Orbiting Global Node Spheres
      const nodeGeo = new THREE.SphereGeometry(0.072, 14, 14);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 0.45,
        metalness: 0.8,
        roughness: 0.1,
      });

      const node1 = new THREE.Mesh(nodeGeo, nodeMat);
      node1.position.set(1.7, 0, 0);
      ring1.add(node1);

      const node2 = new THREE.Mesh(nodeGeo, nodeMat);
      node2.position.set(-1.7, 0, 0);
      ring1.add(node2);

      const node3 = new THREE.Mesh(nodeGeo, nodeMat);
      node3.position.set(0, 1.96, 0);
      ring2.add(node3);

      // 4. Subtle Ambient Stardust
      const pCount = 90;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 9;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 9;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.036,
        transparent: true,
        opacity: 0.5,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // Interactive Drag Rotation
      let isDragging = false;
      let lastX = 0;
      let lastY = 0;
      let targetRotY = 0;
      let targetRotX = 0.15;
      let currRotY = 0;
      let currRotX = 0.15;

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
        targetRotY += dx * 0.012;
        targetRotX = Math.max(-0.8, Math.min(0.8, targetRotX + dy * 0.01));
      };

      const onUp = () => {
        isDragging = false;
      };

      domEl.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onUp);

      const handleResize = () => {
        if (!container || disposed) return;
        const r = container.getBoundingClientRect();
        const w = Math.max(Math.round(r.width || container.clientWidth || 420), 200);
        const h = Math.max(Math.round(r.height || container.clientHeight || 540), 200);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        renderer.render(scene, camera);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      const clock = new THREE.Clock();
      let elapsed = 0;
      let isInView = true;

      const animate = () => {
        if (disposed || !isInView || document.hidden) {
          animationFrameId = null;
          return;
        }
        animationFrameId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        elapsed += dt;

        if (!isDragging) {
          targetRotY += 0.21 * dt;
        }

        const lerpFactor = 1 - Math.pow(1 - 0.08, dt * 60);
        currRotY += (targetRotY - currRotY) * lerpFactor;
        currRotX += (targetRotX - currRotX) * lerpFactor;

        masterGroup.rotation.y = currRotY;
        masterGroup.rotation.x = currRotX;
        masterGroup.position.y = 0.18 + Math.sin(elapsed * 1.1) * 0.08;

        coreMesh.rotation.y = -elapsed * 0.25;
        globeMesh.rotation.z = elapsed * 0.08;
        ring1.rotation.z = elapsed * 0.3;
        ring2.rotation.z = -elapsed * 0.22;
        particles.rotation.y = elapsed * 0.02;

        renderer.render(scene, camera);
      };

      const startLoop = () => {
        if (!disposed && isInView && !document.hidden && animationFrameId === null) {
          clock.getDelta();
          animate();
        }
      };

      const stopLoop = () => {
        if (animationFrameId !== null) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      };

      renderer.render(scene, camera);
      startLoop();

      const observer = new IntersectionObserver(
        ([entry]) => {
          isInView = Boolean(entry?.isIntersecting);
          if (isInView) startLoop();
          else stopLoop();
        },
        { threshold: 0.01 }
      );
      observer.observe(container);

      const onVisibilityChange = () => {
        if (document.hidden) stopLoop();
        else startLoop();
      };
      document.addEventListener("visibilitychange", onVisibilityChange);

      return () => {
        disposed = true;
        stopLoop();
        observer.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        domEl.removeEventListener("webglcontextlost", onContextLost);
        domEl.removeEventListener("webglcontextrestored", onContextRestored);
        domEl.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        resizeObserver.disconnect();
        coreGeo.dispose();
        coreMat.dispose();
        globeGeo.dispose();
        globeMat.dispose();
        ring1Geo.dispose();
        ring2Geo.dispose();
        ringMatBright.dispose();
        ringMatAccent.dispose();
        nodeGeo.dispose();
        nodeMat.dispose();
        pGeo.dispose();
        pMat.dispose();
        renderer.forceContextLoss?.();
        renderer.dispose();
      };
    } catch (err) {
      console.warn("Contact WebGL fallback triggered:", err);
      queueMicrotask(() => {
        if (!disposed) setWebglUnavailable(true);
      });
    }
  }, []);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <svg
          viewBox="0 0 360 360"
          className="w-[78%] max-w-[320px] opacity-85"
          fill="none"
        >
          <circle cx="180" cy="170" r="76" fill="url(#rvCore)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <ellipse cx="180" cy="170" rx="126" ry="44" stroke="rgba(255,255,255,0.68)" strokeWidth="1.8" transform="rotate(-24 180 170)" />
          <ellipse cx="180" cy="170" rx="146" ry="52" stroke="rgba(252,165,165,0.62)" strokeWidth="1.4" transform="rotate(28 180 170)" />
          <ellipse cx="180" cy="170" rx="76" ry="26" stroke="rgba(254,226,226,0.35)" strokeWidth="1" />
          <ellipse cx="180" cy="170" rx="28" ry="76" stroke="rgba(254,226,226,0.3)" strokeWidth="1" />
          <circle cx="294" cy="118" r="5" fill="#FFFFFF" />
          <circle cx="64" cy="222" r="4.5" fill="#FFFFFF" />
          <circle cx="248" cy="242" r="4" fill="#FCA5A5" />
          <defs>
            <radialGradient id="rvCore" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#DC2626" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#450A0E" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0A0A0C" stopOpacity="1" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      title="Drag to spin 3D Global Atelier"
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
      style={{ zIndex: 1 }}
    />
  );
}
