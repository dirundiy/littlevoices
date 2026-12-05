"use client";

import { useMotionPref } from "./MotionProvider";

const PETALS = [
  { left: "10%", delay: "0s", dur: "19s", drift: "70px", color: "#F3B6C6" },
  { left: "34%", delay: "7s", dur: "23s", drift: "-50px", color: "#DCC9F0" },
  { left: "62%", delay: "3s", dur: "21s", drift: "60px", color: "#F3B6C6" },
  { left: "86%", delay: "11s", dur: "24s", drift: "-60px", color: "#DCC9F0" },
];

/** A few slow, sparse petals. Not rendered at all when motion is off. */
export function Petals() {
  const { motion } = useMotionPref();
  if (!motion) return null;
  return (
    <>
      {PETALS.map((p, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="petal"
          style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur, background: p.color, ["--drift" as string]: p.drift }}
        />
      ))}
    </>
  );
}
