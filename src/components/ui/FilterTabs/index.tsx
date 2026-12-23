"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type FilterOption<T extends string> = {
  id: T;
  label: string;
  count: number;
};

type FilterTabsProps<T extends string> = {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  /** Identificador único do indicador animado (se houver mais de um FilterTabs na página). */
  layoutId?: string;
};

/** Filtros em "pílulas" com indicador animado. Botões com aria-pressed (filtros, não tabs ARIA). */
export default function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  label,
  layoutId = "filter-indicator",
}: FilterTabsProps<T>) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex w-max gap-1 border border-concrete-200 bg-white p-1">
        {options.map((option) => {
          const active = option.id === value;
          return (
            <li key={option.id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onChange(option.id)}
                className={cn(
                  "relative isolate flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200",
                  active ? "text-white" : "text-steel hover:text-brand-navy",
                )}
              >
                {active && (
                  <motion.span
                    layoutId={layoutId}
                    aria-hidden
                    className="absolute inset-0 -z-10 bg-brand-navy"
                    transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                {option.label}
                <span className={cn("text-xs tabular-nums", active ? "text-brand-yellow" : "text-steel/80")}>
                  {option.count}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
