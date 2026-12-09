"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let x = 0;
    let y = 0;
    let active = false;
    let scrolling = false;
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;

    const applyTransform = () => {
      const scale = active ? (scrolling ? 0.92 : 1) : 0.72;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      el.style.opacity = active ? "1" : "0";
    };

    applyTransform();

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target instanceof Element ? e.target : null;
      x = e.clientX;
      y = e.clientY;
      active = pathname === "/" && !target?.closest("header");
      applyTransform();
    };

    const handlePointerLeave = () => {
      active = false;
      applyTransform();
    };

    const handleScroll = () => {
      scrolling = true;
      applyTransform();
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        scrolling = false;
        applyTransform();
      }, 150);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      if (scrollTimer) clearTimeout(scrollTimer);
    };
  }, [pathname]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="cursor-label"
    />
  );
}
