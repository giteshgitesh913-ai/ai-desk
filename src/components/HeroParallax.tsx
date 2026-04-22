"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** How much the content drifts against scroll (px per 100vh). */
  strength?: number;
};

export function HeroParallax({
  children,
  className = "",
  strength = 80,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window !== "undefined") {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.matches) return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight || 1;
      const ratio = Math.max(-1, Math.min(1, -top / vh));
      el.style.setProperty("--parallax-y", `${ratio * strength}px`);
      el.style.setProperty("--parallax-fade", `${Math.max(0, 1 - ratio * 1.1)}`);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      className={className}
      style={
        {
          transform: "translate3d(0, var(--parallax-y, 0px), 0)",
          opacity: "var(--parallax-fade, 1)",
          willChange: "transform, opacity",
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
