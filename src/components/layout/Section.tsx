import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
  padded?: boolean;
}

export function Section({
  children,
  className,
  id,
  dark = false,
  padded = true,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        padded && "py-16 sm:py-24",
        dark
          ? "bg-brand-slate text-brand-sand"
          : "bg-brand-sand text-brand-slate",
        "relative overflow-hidden transition-colors duration-300",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
