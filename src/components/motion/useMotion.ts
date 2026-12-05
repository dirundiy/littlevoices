"use client";

import { useEffect, useRef } from "react";
import { useMotionPref } from "./MotionProvider";

/**
 * Layered parallax: descendants with `data-parallax="<depth>"` drift with scroll and,
 * on mouse devices, with the pointer. Skipped entirely when motion is off or on
 * touch devices (where it would only cost battery).
 */
export function useLayeredParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { motion } = useMotionPref();
  useEffect(() => {
    const root = ref.current;
    if (!root || !motion || !window.matchMedia("(pointer: fine)").matches) return;
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]"));
    let px = 0;
    let py = 0;
    let frame = 0;
    const render = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const scroll = Math.max(-rect.height, Math.min(rect.height, -rect.top));
      for (const layer of layers) {
        const depth = Number(layer.dataset.parallax) || 0;
        layer.style.transform = `translate3d(${(px * depth * 14).toFixed(1)}px, ${(scroll * depth * 0.22 + py * depth * 10).toFixed(1)}px, 0)`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onPointer = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth - 0.5;
      py = e.clientY / window.innerHeight - 0.5;
      schedule();
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    render();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onPointer);
      if (frame) cancelAnimationFrame(frame);
      for (const layer of layers) layer.style.transform = "";
    };
  }, [motion]);
  return ref;
}
