"use client";

import { ElementType, ReactNode } from "react";
import { useInView } from "@/lib/useInView";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  stagger?: boolean;
};

export default function Reveal({ children, className = "", as: Tag = "div", stagger = false }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const base = stagger ? "reveal-stagger" : "reveal-fade-up";
  const Comp = Tag as ElementType;

  return (
    <Comp ref={ref} className={`${base} ${inView ? "is-visible" : ""} ${className}`.trim()}>
      {children}
    </Comp>
  );
}
