import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
  inverted = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
  inverted?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em]",
            inverted ? "text-[#FACC15]" : "text-[#15803D]",
          )}
        >
          <span
            className={cn("h-0.5 w-6 rounded-full", inverted ? "bg-[#FACC15]" : "bg-[#CA8A04]")}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          "mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-[2.75rem] leading-[1.12]",
          inverted ? "text-white" : "text-[#0B2545]",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            inverted ? "text-slate-200" : "text-slate-600",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
