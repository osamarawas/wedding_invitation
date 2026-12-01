"use client";

import { useLayoutEffect, useState } from "react";

type Point = { x: number; y: number };

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function centerPoint(t: number, width: number, height: number): Point {
  const y = 8 + t * (height - 16);
  const right = width - 18;
  const left = 18;
  const base = right + (left - right) * t;
  const settle = Math.min(1, Math.sin(Math.PI * t) * 5);
  const wave =
    -Math.sin(t * Math.PI * 6) * 0.7 +
    Math.sin(t * Math.PI * 2.4 + 0.7) * 0.22 +
    Math.sin(t * Math.PI * 12.5 + 0.4) * 0.08;
  const x = base + wave * width * 0.36 * settle;

  return {
    x: clamp(x, 12, width - 12),
    y: clamp(y, 6, height - 6),
  };
}

function offsetPoints(points: Point[], gap: number): Point[] {
  return points.map((point, index) => {
    const prev = points[Math.max(0, index - 1)];
    const next = points[Math.min(points.length - 1, index + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const length = Math.hypot(dx, dy) || 1;
    const along = index / (points.length - 1);
    const open = Math.min(1, Math.min(along, 1 - along) * 24);
    const spread = gap * open;
    return {
      x: point.x + (-dy / length) * spread,
      y: point.y + (dx / length) * spread,
    };
  });
}

function toCurve(points: Point[]) {
  const [first] = points;
  let path = `M ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const p0 = points[Math.max(0, index - 1)];
    const p1 = points[index];
    const p2 = points[index + 1];
    const p3 = points[Math.min(points.length - 1, index + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    path += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  return path;
}

function ribbon(width: number, height: number, gap: number) {
  const steps = Math.max(64, Math.round(height / 70));
  const center = Array.from({ length: steps + 1 }, (_, index) => centerPoint(index / steps, width, height));
  center[0] = { x: width - 14, y: 8 };
  center[center.length - 1] = { x: 14, y: height - 8 };
  return toCurve(offsetPoints(center, gap));
}

export function FlowLine() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const page = document.querySelector(".page");
    if (!page) return;

    const measure = () => {
      const width = page.clientWidth;
      const main = page.querySelector("main");
      const height = main ? main.offsetTop + main.offsetHeight : page.clientHeight;
      setSize((current) => {
        if (Math.abs(current.width - width) < 2 && Math.abs(current.height - height) < 2) return current;
        return { width, height };
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(page);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  if (size.width < 2 || size.height < 2) return null;

  return (
    <svg
      className="flow"
      viewBox={`0 0 ${size.width} ${size.height}`}
      width={size.width}
      height={size.height}
      aria-hidden="true"
    >
      <path d={ribbon(size.width, size.height, 13)} />
      <path d={ribbon(size.width, size.height, -12)} />
    </svg>
  );
}
