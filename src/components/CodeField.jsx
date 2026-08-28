import { useEffect, useRef } from "react";
import "./CodeField.css";

const GLYPHS = "01<>[]{}/\\|=+*#@%&$;:_-~^".split("");
const CELL_W = 15;
const CELL_H = 20;
const FONT_SIZE = 14;

// Deterministic pseudo-random hash, used instead of Math.random so every
// cell keeps a stable identity across frames (no re-seeding on resize glitches).
function hash(x, y) {
  let h = x * 374761393 + y * 668265263;
  h = (h ^ (h >> 13)) * 1274126177;
  h = h ^ (h >> 16);
  return ((h >>> 0) % 100000) / 100000;
}

function smoothNoise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);

  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export default function CodeField({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cols = 0;
    let rows = 0;
    let glyphIndex = new Uint8Array(0);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -9999, y: -9999 };
    const pointerEased = { x: -9999, y: -9999 };
    let frame = 0;
    let raf = 0;
    let running = true;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(w / CELL_W) + 1;
      rows = Math.ceil(h / CELL_H) + 1;
      glyphIndex = new Uint8Array(cols * rows);
      for (let i = 0; i < glyphIndex.length; i++) {
        glyphIndex[i] = Math.floor(hash(i, i * 7 + 3) * GLYPHS.length);
      }

      ctx.font = `${FONT_SIZE}px ${getMonoFontStack()}`;
      ctx.textBaseline = "top";
    }

    function getMonoFontStack() {
      return `"Martian Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }

    function onPointerLeave() {
      pointer.x = -9999;
      pointer.y = -9999;
    }

    function draw() {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      const t = frame * 0.0035;
      const pointerRadius = 230;

      // Ease the glow toward the real cursor instead of snapping to it —
      // higher factor = faster, tighter tracking.
      const ease = 0.28;
      pointerEased.x += (pointer.x - pointerEased.x) * ease;
      pointerEased.y += (pointer.y - pointerEased.y) * ease;

      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          const px = gx * CELL_W;
          const py = gy * CELL_H;

          // Ambient flicker via smooth noise (slow drift, always-on base texture).
          const n = smoothNoise(gx * 0.18 + t * 2, gy * 0.18 - t * 1.4);
          let alpha = Math.max(0, n - 0.45) * 0.5;

          // Pointer spotlight: nearby glyphs brighten and occasionally re-roll.
          const pd = Math.hypot(px - pointerEased.x, py - pointerEased.y);
          if (pd < pointerRadius) {
            const boost = (1 - pd / pointerRadius) ** 1.4;
            alpha += boost * 1.1;
            if (boost > 0.4 && frame % 2 === 0) {
              const idx = gy * cols + gx;
              glyphIndex[idx] = Math.floor(hash(gx + frame, gy - frame) * GLYPHS.length);
            }
          }

          if (alpha <= 0.02) continue;
          alpha = Math.min(alpha, 0.95);

          const idx = gy * cols + gx;
          ctx.fillStyle = `rgba(220, 220, 220, ${alpha.toFixed(3)})`;
          ctx.fillText(GLYPHS[glyphIndex[idx]], px, py);
        }
      }

      frame++;
      if (running) raf = requestAnimationFrame(draw);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const onVisibility = () => {
      running = document.visibilityState === "visible" && !reduceMotion;
      if (running) raf = requestAnimationFrame(draw);
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reduceMotion) {
      draw();
      running = false;
    } else {
      running = true;
      raf = requestAnimationFrame(draw);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className={`code-field ${className}`} aria-hidden="true" />;
}
