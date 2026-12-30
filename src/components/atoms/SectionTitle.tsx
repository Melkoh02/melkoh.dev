import type { ReactNode } from "react";

interface SectionTitleProps {
  children: ReactNode;
}

export default function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h2 className="reveal text-[clamp(32px,4vw,50px)] leading-[1.05] font-semibold tracking-[-0.02em]">
      {children}
    </h2>
  );
}
