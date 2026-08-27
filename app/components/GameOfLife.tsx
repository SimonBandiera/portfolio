"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient, interactive Conway's Game of Life rendered on a fixed canvas behind
 * the page. White phosphor cells with CRT-style decay trails; the cursor seeds
 * life. A small mono readout frames it as a monitored system.
 */
export function GameOfLife() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CS = 22;
    const ACC = [188, 194, 188];
    const HI = [255, 255, 255];

    let cols = 0;
    let rows = 0;
    let cur = new Uint8Array(0);
    let nxt = new Uint8Array(0);
    let heat = new Float32Array(0);
    let W = 0;
    let H = 0;
    let gen = 0;
    let pop = 0;

    const wrap = (v: number, m: number) => ((v % m) + m) % m;
    const idx = (x: number, y: number) => wrap(y, rows) * cols + wrap(x, cols);

    function glider(x: number, y: number) {
      const p = [[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]];
      for (const [dx, dy] of p) cur[idx(x + dx, y + dy)] = 1;
    }
    function seed(d: number) {
      for (let i = 0; i < cur.length; i++) cur[i] = Math.random() < d ? 1 : 0;
      for (let k = 0; k < 7; k++) glider((Math.random() * cols) | 0, (Math.random() * rows) | 0);
    }
    function stamp(cx: number, cy: number, r: number) {
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r; dx <= r; dx++) {
          if (Math.random() < 0.5) {
            const i = idx(cx + dx, cy + dy);
            cur[i] = 1;
            heat[i] = 1;
          }
        }
    }

    function alloc() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas!.width = (W * dpr) | 0;
      canvas!.height = (H * dpr) | 0;
      canvas!.style.width = W + "px";
      canvas!.style.height = H + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / CS) + 1;
      rows = Math.ceil(H / CS) + 1;
      cur = new Uint8Array(cols * rows);
      nxt = new Uint8Array(cols * rows);
      heat = new Float32Array(cols * rows);
      seed(0.13);
    }

    function step() {
      let p = 0;
      for (let y = 0; y < rows; y++) {
        const yu = wrap(y - 1, rows) * cols;
        const yd = wrap(y + 1, rows) * cols;
        const yc = y * cols;
        for (let x = 0; x < cols; x++) {
          const xl = wrap(x - 1, cols);
          const xr = wrap(x + 1, cols);
          const n =
            cur[yu + xl] + cur[yu + x] + cur[yu + xr] +
            cur[yc + xl] + cur[yc + xr] +
            cur[yd + xl] + cur[yd + x] + cur[yd + xr];
          const a = cur[yc + x];
          const alive = a ? n === 2 || n === 3 : n === 3;
          nxt[yc + x] = alive ? 1 : 0;
          if (alive) p++;
        }
      }
      const t = cur;
      cur = nxt;
      nxt = t;
      pop = p;
      gen++;
      if (pop < cols * rows * 0.015) seed(0.12);
      else if (Math.random() < 0.05) glider((Math.random() * cols) | 0, (Math.random() * rows) | 0);
    }

    function render() {
      for (let i = 0; i < cur.length; i++) {
        if (cur[i]) heat[i] = 1;
        else heat[i] *= 0.9;
      }
      ctx!.clearRect(0, 0, W, H);
      ctx!.globalCompositeOperation = "lighter";
      for (let y = 0; y < rows; y++) {
        const yc = y * cols;
        const py = y * CS;
        for (let x = 0; x < cols; x++) {
          const h = heat[yc + x];
          if (h <= 0.06) continue;
          const px = x * CS;
          ctx!.fillStyle = `rgba(${ACC[0]},${ACC[1]},${ACC[2]},${h * 0.09})`;
          ctx!.fillRect(px, py, CS, CS);
          ctx!.fillStyle = `rgba(${HI[0]},${HI[1]},${HI[2]},${h * 0.42})`;
          ctx!.fillRect(px + 4, py + 4, CS - 8, CS - 8);
        }
      }
      ctx!.globalCompositeOperation = "source-over";
    }

    let raf = 0;
    let last = 0;
    let acc = 0;
    const STEP = 185;
    function frame(ts: number) {
      if (!last) last = ts;
      acc += ts - last;
      last = ts;
      if (acc > STEP * 4) acc = STEP;
      while (acc >= STEP) {
        step();
        acc -= STEP;
      }
      render();
      raf = requestAnimationFrame(frame);
    }

    const onMove = (e: PointerEvent) => stamp((e.clientX / CS) | 0, (e.clientY / CS) | 0, 1);
    const onDown = (e: PointerEvent) => stamp((e.clientX / CS) | 0, (e.clientY / CS) | 0, 3);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });

    let rt: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(alloc, 180);
    };
    window.addEventListener("resize", onResize);

    alloc();
    if (reduce) {
      step();
      render();
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 z-0 block" aria-hidden="true" />
      <div
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, transparent 0%, rgba(18,18,18,.35) 55%, rgba(10,10,10,.72) 100%), linear-gradient(180deg, rgba(18,18,18,.55) 0%, rgba(18,18,18,.30) 22%, rgba(18,18,18,.42) 60%, rgba(10,10,10,.78) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{ boxShadow: "inset 0 0 200px 40px rgba(6,6,6,.85)", mixBlendMode: "multiply" }}
        aria-hidden="true"
      />
    </>
  );
}
