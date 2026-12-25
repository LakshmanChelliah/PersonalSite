"use client";
import { useEffect, useRef } from "react";

const W = 132;
const H = 40;

/** Laksh's Nissan 350Z, drawn in text. Drag or use the arrow keys to turn it. */
export function Car() {
  const pre = useRef<HTMLPreElement>(null);
  useEffect(() => {
    const el = pre.current!;
    let stopped = false;
    let cleanup = () => {};
    // The model is only built once the car is close to the screen.
    const watch = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        const { buildZ33, renderAscii } = await import("./z33.js");
        if (stopped) return;
        const model = buildZ33();
        let yaw = -0.6;
        let last: number | null = null;
        let frame = 0;
        const draw = () => {
          frame = 0;
          el.textContent = renderAscii(model, W, H, yaw, 0.2);
        };
        const turn = (by: number) => {
          yaw += by;
          if (!frame) frame = requestAnimationFrame(draw);
        };
        const down = (e: PointerEvent) => {
          last = e.clientX;
          el.setPointerCapture(e.pointerId);
        };
        const move = (e: PointerEvent) => {
          if (last === null) return;
          turn((e.clientX - last) * 0.01);
          last = e.clientX;
        };
        const up = () => {
          last = null;
        };
        const key = (e: KeyboardEvent) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          turn(e.key === "ArrowLeft" ? -0.15 : 0.15);
        };
        el.addEventListener("pointerdown", down);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
        el.addEventListener("keydown", key);
        draw();
        cleanup = () => {
          cancelAnimationFrame(frame);
          el.removeEventListener("pointerdown", down);
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
          el.removeEventListener("keydown", key);
        };
      },
      { rootMargin: "300px" },
    );
    watch.observe(el);
    return () => {
      stopped = true;
      watch.disconnect();
      cleanup();
    };
  }, []);
  return (
    <figure className="car">
      <pre
        ref={pre}
        tabIndex={0}
        role="img"
        aria-label="A Nissan 350Z drawn in text characters. Use the left and right arrow keys to turn it."
      >
        {"\n".repeat(H)}
      </pre>
      <figcaption>A Nissan 350Z made of text. Drag to turn it.</figcaption>
    </figure>
  );
}
