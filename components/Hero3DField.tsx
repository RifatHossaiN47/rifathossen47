"use client";

import { useEffect, useRef } from "react";

type Vec3 = [number, number, number];

// Regular icosahedron vertices & edges (pure geometric 3D wireframe, zero bundle deps)
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTS: Vec3[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
];

const VERTS: Vec3[] = RAW_VERTS.map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const EDGES: Array<[number, number]> = [];
for (let i = 0; i < VERTS.length; i++) {
  for (let j = i + 1; j < VERTS.length; j++) {
    const d = Math.hypot(
      VERTS[i][0] - VERTS[j][0],
      VERTS[i][1] - VERTS[j][1],
      VERTS[i][2] - VERTS[j][2]
    );
    if (d < 1.15) {
      EDGES.push([i, j]);
    }
  }
}

export function Hero3DField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let rafId = 0;
    let angleY = 0.45;
    let angleX = 0.35;
    let pointerX = 0;
    let pointerY = 0;
    let width = 0;
    let height = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(v: Vec3, ax: number, ay: number, cx: number, cy: number, scale: number) {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = v[0] * cosY - v[2] * sinY;
      const z1 = v[0] * sinY + v[2] * cosY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = v[1] * cosX - z1 * sinX;
      const z2 = v[1] * sinX + z1 * cosX;

      const fov = 3.2;
      const depth = fov / (fov + z2 + 1.2);
      return {
        x: cx + x1 * scale * depth,
        y: cy + y2 * scale * depth,
        z: z2,
      };
    }

    function drawFrame() {
      if (!ctx || width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.78;
      const cy = height * 0.48;
      const radius = Math.min(width, height) * 0.42;

      const ax = angleX + pointerY * 0.25;
      const ay = angleY + pointerX * 0.35;

      // Outer geodesic icosahedron
      const pts = VERTS.map((v) => project(v, ax, ay, cx, cy, radius));

      ctx.lineWidth = 1;
      for (const [a, b] of EDGES) {
        const pA = pts[a];
        const pB = pts[b];
        const avgZ = (pA.z + pB.z) * 0.5;
        const alpha = Math.max(0.05, Math.min(0.26, 0.16 - avgZ * 0.08));
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pA.x, pA.y);
        ctx.lineTo(pB.x, pB.y);
        ctx.stroke();
      }

      // Inner counter-rotating octahedron core
      const innerScale = radius * 0.48;
      const innerRaw: Vec3[] = [
        [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1],
      ];
      const innerPts = innerRaw.map((v) => project(v, -ax * 1.1, -ay * 1.2, cx, cy, innerScale));
      ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
      for (let i = 0; i < innerPts.length; i++) {
        for (let j = i + 1; j < innerPts.length; j++) {
          if (Math.floor(i / 2) === Math.floor(j / 2)) continue;
          ctx.beginPath();
          ctx.moveTo(innerPts[i].x, innerPts[i].y);
          ctx.lineTo(innerPts[j].x, innerPts[j].y);
          ctx.stroke();
        }
      }

      // Glowing monochrome vertex nodes
      for (const p of pts) {
        const alpha = Math.max(0.15, Math.min(0.7, 0.42 - p.z * 0.22));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }
    }

    function tick() {
      if (!reduceMotion && !document.hidden) {
        angleY += 0.0028;
        angleX += 0.0011;
      }
      drawFrame();
      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function onPointerMove(e: MouseEvent) {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }

    function onMotionChange(e: MediaQueryListEvent) {
      reduceMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      if (reduceMotion) {
        drawFrame();
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    resize();
    drawFrame();
    if (!reduceMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
