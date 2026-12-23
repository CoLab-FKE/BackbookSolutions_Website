"use client";

import { ChevronDown, MessageCircle } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { buttonVariants } from "@/components/ui/Button";
import { quickRequest } from "@/data/content";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, quickRequestMessage } from "@/lib/whatsapp";

type QuickRequestFormProps = {
  className?: string;
};

/**
 * Pedido rápido: "O que procura?" + interesse → abre o WhatsApp com a mensagem já escrita.
 * Usado no Hero e no CTA final (pensado para fundos navy).
 */
export default function QuickRequestForm({ className }: QuickRequestFormProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [interest, setInterest] = useState(quickRequest.interests[0]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = buildWhatsAppUrl(quickRequestMessage(query, interest));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // Célula com sublinhado navy que cresce no foco (indicador de foco visível; fica sempre sobre branco).
  const cellClass =
    "relative bg-white px-4 py-3 transition-colors focus-within:bg-concrete-50 after:absolute after:inset-x-4 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-navy after:transition-transform after:duration-300 focus-within:after:scale-x-100";
  const labelClass = "block text-[0.68rem] font-bold uppercase tracking-[0.16em] text-steel";
  const fieldClass =
    "mt-1 block w-full bg-transparent text-base font-medium text-brand-navy outline-none focus-visible:shadow-none placeholder:text-steel/70";

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "grid gap-px overflow-hidden rounded-sm bg-white/15 p-px sm:grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)_auto]",
        className,
      )}
    >
      <div className={cn(cellClass, "sm:col-span-2 lg:col-span-1")}>
        <label htmlFor={`${id}-query`} className={labelClass}>
          {quickRequest.inputLabel}
        </label>
        <input
          id={`${id}-query`}
          name="query"
          type="text"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={quickRequest.inputPlaceholder}
          className={fieldClass}
        />
      </div>

      <div className={cellClass}>
        <label htmlFor={`${id}-interest`} className={labelClass}>
          {quickRequest.selectLabel}
        </label>
        <select
          id={`${id}-interest`}
          name="interest"
          value={interest}
          onChange={(event) => setInterest(event.target.value)}
          className={cn(fieldClass, "cursor-pointer appearance-none pr-6")}
        >
          {quickRequest.interests.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-4 bottom-4 size-4 text-brand-navy" />
      </div>

      <button
        type="submit"
        className={cn(buttonVariants({ variant: "primary", size: "lg" }), "h-auto min-h-14 rounded-none px-6")}
      >
        <MessageCircle aria-hidden className="size-5" />
        {quickRequest.submitLabel}
      </button>
    </form>
  );
}
