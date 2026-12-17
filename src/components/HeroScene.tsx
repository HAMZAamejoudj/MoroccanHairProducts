"use client";
import { useEffect, useRef } from "react";

/** Photo cluster that leans toward the pointer. It only runs while the pointer is moving and eases to rest, so it costs nothing when idle. */
export function HeroStage({ children, className }: { children: React.ReactNode; className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const s = stage.current; if (!s) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, visible = true;
    const paint = () => { s.style.transform = `rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg)`; };
    const loop = () => {
      raf = 0; x += (tx - x) * 0.1; y += (ty - y) * 0.1; paint();
      if (visible && (Math.abs(tx - x) > 0.002 || Math.abs(ty - y) > 0.002)) raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => { if (!visible) return; tx = (e.clientX / window.innerWidth) * 2 - 1; ty = (e.clientY / window.innerHeight) * 2 - 1; if (!raf) raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(s); window.addEventListener("pointermove", move, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return <div className={className} style={{ perspective: "1100px" }}><div ref={stage} className="relative size-full" style={{ transformStyle: "preserve-3d" }}>{children}</div></div>;
}
