import { useLayoutEffect, useRef, useState } from "react";
import useHydrated from "../useHydrated";
import "./OutlineHeading.css";

const FONT_FAMILY = '"Inter Tight", "Inter", sans-serif';
const FONT_WEIGHT = 600;
const REF_SIZE = 100;

function getMeasureCtx() {
  if (!getMeasureCtx.ctx) {
    getMeasureCtx.ctx = document.createElement("canvas").getContext("2d");
  }
  return getMeasureCtx.ctx;
}

function measureLine(text) {
  const ctx = getMeasureCtx();
  ctx.font = `${FONT_WEIGHT} ${REF_SIZE}px ${FONT_FAMILY}`;
  const m = ctx.measureText(text);
  const ascent = m.actualBoundingBoxAscent || REF_SIZE * 0.74;
  const descent = m.actualBoundingBoxDescent || REF_SIZE * 0.02;
  return { width: m.width, ascent, descent };
}

// Renders each line as SVG stroked text instead of CSS -webkit-text-stroke —
// the CSS version shows crossing/doubled outlines on diagonal letters (A, R, M)
// on several browsers/GPUs; SVG path stroking doesn't have that artifact.
export default function OutlineHeading({ lines, minSize = 30, maxSize = 118, className = "" }) {
  const wrapRef = useRef(null);
  const [fontSize, setFontSize] = useState(maxSize);
  // The SVG lines are measured with a canvas, which only exists in the browser.
  // On the pre-rendered HTML the heading stays empty (its text lives in the
  // parent's aria-label) and the lines appear right after hydration, before paint.
  const mounted = useHydrated();

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    function recalc() {
      const containerWidth = el.clientWidth;
      if (!containerWidth) return;
      const widestAtRef = Math.max(...lines.map((line) => measureLine(line).width));
      const scale = containerWidth / widestAtRef;
      setFontSize(Math.min(maxSize, Math.max(minSize, REF_SIZE * scale)));
    }

    recalc();

    // Canvas measurement can run before the webfont finishes loading, which
    // silently falls back to a system font with different metrics — the SVG
    // then ships sized for that fallback while the real font renders inside
    // it, so the two lines drift out of place. Re-measure once fonts settle.
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) recalc();
    });

    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [lines, minSize, maxSize]);

  const scale = fontSize / REF_SIZE;
  const strokeWidth = Math.max(1, fontSize * 0.012);

  return (
    <div ref={wrapRef} className={`outline-heading ${className}`}>
      {mounted && lines.map((line, i) => {
        const { width, ascent, descent } = measureLine(line);
        const w = width * scale;
        const h = (ascent + descent) * scale;
        return (
          <svg
            key={line}
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            className="outline-heading__line"
            style={{ marginTop: i === 0 ? 0 : -fontSize * 0.08 }}
            aria-hidden="true"
          >
            <text
              x="0"
              y={ascent * scale}
              fontFamily={FONT_FAMILY}
              fontWeight={FONT_WEIGHT}
              fontSize={fontSize}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              {line}
            </text>
          </svg>
        );
      })}
    </div>
  );
}
