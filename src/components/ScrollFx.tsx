"use client";
import { useEffect, useRef } from "react";

/* Scroll motion for every page: content below the fold fades up as it arrives, images zoom in, siblings are staggered, and a thin bar
   follows reading progress. Attributes (not classes) are used so React re-renders never wipe the revealed state. */
const CANDIDATES = "h1,h2,h3,h4,p,li,details,table,figure,blockquote,form > *,.card,.card-dark,.btn,img";

export function ScrollFx() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.getElementById("main"); if (!main) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    let queued = 0;
    const scan = () => {
      queued = 0;
      const all = Array.from(main.querySelectorAll<HTMLElement>(CANDIDATES)).filter((el) => !el.closest(".hero-bg, [data-nofx]") && !el.hasAttribute("data-fx"));
      const set = new Set(all);
      const lone = all.filter((el) => { for (let p = el.parentElement; p && p !== main; p = p.parentElement) if (set.has(p) || p.hasAttribute("data-fx")) return false; return true; });
      const seen = new Map<Element, number>();
      for (const el of lone) {
        const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top < window.innerHeight * 0.92) continue; // already on screen: the page fade covers it
        const parent = el.parentElement!; const n = seen.get(parent) ?? 0; seen.set(parent, n + 1);
        el.setAttribute("data-fx", el.matches("img,figure") ? "zoom" : "up"); el.style.setProperty("--d", `${Math.min(n, 5) * 90}ms`);
      }
      main.querySelectorAll("[data-fx]:not([data-in])").forEach((el) => io.observe(el)); // also re-attaches after a remount
    };
    const queue = () => { if (!queued) queued = requestAnimationFrame(scan); };
    scan(); const mo = new MutationObserver(queue); mo.observe(main, { childList: true, subtree: true });
    let tick = 0;
    const onScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; const d = document.documentElement; bar.current?.style.setProperty("--p", String(Math.min(1, window.scrollY / Math.max(1, d.scrollHeight - window.innerHeight)))); }); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => { io.disconnect(); mo.disconnect(); cancelAnimationFrame(queued); cancelAnimationFrame(tick); window.removeEventListener("scroll", onScroll); };
  }, []);
  return <div ref={bar} className="fx-progress" aria-hidden="true" />;
}
