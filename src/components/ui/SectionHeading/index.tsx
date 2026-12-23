import type { ReactNode } from "react";
import Reveal, { RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Numeração da secção (01, 02, 03…). */
  number: string;
  eyebrow: string;
  title: string;
  /** id do h2, para o `aria-labelledby` da secção. */
  titleId: string;
  description?: string;
  /** `dark` para secções com fundo navy. */
  tone?: "light" | "dark";
  /** Conteúdo à direita no desktop (ex.: um botão). */
  action?: ReactNode;
  className?: string;
};

export default function SectionHeading({
  number,
  eyebrow,
  title,
  titleId,
  description,
  tone = "light",
  action,
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <Reveal className={cn("flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div className="max-w-3xl">
        <RevealItem className="flex items-center gap-4">
          <span
            className={cn(
              "grid h-8 min-w-10 place-items-center px-2 font-display text-lg font-bold",
              dark ? "bg-brand-yellow text-brand-navy" : "bg-brand-navy text-brand-yellow",
            )}
          >
            {number}
          </span>
          <span
            className={cn(
              "text-xs font-bold tracking-[0.2em] uppercase",
              dark ? "text-white/70" : "text-steel",
            )}
          >
            {eyebrow}
          </span>
          <span aria-hidden className={cn("hidden h-px w-24 sm:block", dark ? "bg-white/20" : "bg-brand-navy/20")} />
        </RevealItem>

        <RevealItem>
          <h2
            id={titleId}
            className={cn(
              "mt-5 font-display text-4xl leading-[0.95] font-bold tracking-tight text-balance uppercase sm:text-5xl lg:text-6xl",
              dark ? "text-white" : "text-brand-navy",
            )}
          >
            {title}
          </h2>
        </RevealItem>

        {description && (
          <RevealItem>
            <p className={cn("mt-4 max-w-2xl text-base sm:text-lg", dark ? "text-white/70" : "text-steel")}>
              {description}
            </p>
          </RevealItem>
        )}
      </div>

      {action && <RevealItem className="shrink-0">{action}</RevealItem>}
    </Reveal>
  );
}
