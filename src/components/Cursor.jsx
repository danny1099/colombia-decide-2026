import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// A fluid dot-and-ring cursor. The ring lags behind the dot with spring physics
// and scales up over any element carrying data-cursor="magnetic".
export default function Cursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [hidden, setHidden] = useState(true);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const ringX = useSpring(mx, { damping: 25, stiffness: 300, mass: 0.5 });
  const ringY = useSpring(my, { damping: 25, stiffness: 300, mass: 0.5 });
  const scale = useRef(1);
  const [ringScale, setRingScale] = useState(1);

  useEffect(() => {
    const move = (e) => {
      setHidden(false);
      mx.set(e.clientX);
      my.set(e.clientY);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const magnetic = el && el.closest && el.closest('[data-cursor="magnetic"]');
      setIsPointer(!!magnetic);
      setRingScale(magnetic ? 2.4 : 1);
    };
    const leave = () => setHidden(true);
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [mx, my]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[999] hidden md:block transition-opacity duration-300 ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      <motion.div
        className="absolute h-2 w-2 rounded-full bg-[var(--neon)]"
        style={{ left: mx, top: my, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="absolute rounded-full border transition-colors duration-200"
        style={{
          left: ringX,
          top: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: 34,
          height: 34,
          scale: ringScale,
          borderColor: isPointer ? "var(--neon)" : "rgba(255,255,255,0.35)",
          backgroundColor: isPointer ? "rgba(0,229,255,0.08)" : "transparent",
        }}
        transition={{ scale: { type: "spring", damping: 20, stiffness: 260 } }}
      />
    </div>
  );
}
