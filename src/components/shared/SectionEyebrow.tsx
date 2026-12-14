"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type SectionEyebrowProps = {
  number: string;
  children: ReactNode;
};

export function SectionEyebrow({ number, children }: SectionEyebrowProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <p
      ref={ref}
      className={`mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary transition-all duration-3000 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      <span className="font-mono text-[11px] text-muted-foreground">{number}</span>
      <span aria-hidden="true" className="h-px w-8 bg-primary/35" />
      {children}
    </p>
  );
}
