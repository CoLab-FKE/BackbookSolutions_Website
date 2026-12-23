"use client";

import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { whatsappLabels } from "@/data/content";
import { buildWhatsAppUrl, genericMessage } from "@/lib/whatsapp";

/** Botão de WhatsApp fixo no canto inferior direito, em todas as páginas (ver app/layout.tsx). */
export default function WhatsAppFloat() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <aside aria-label={whatsappLabels.floating}>
      <motion.a
        href={buildWhatsAppUrl(genericMessage())}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsappLabels.floating}
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.6, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
        className="group fixed right-4 bottom-4 z-40 flex h-14 items-center gap-0 rounded-full bg-whatsapp pr-4 pl-4 text-white shadow-[0_12px_30px_-8px_rgba(10,18,49,0.55)] transition-[background-color,gap] duration-300 hover:gap-2 hover:bg-whatsapp-600 focus-visible:gap-2 sm:right-6 sm:bottom-6"
      >
        <MessageCircle aria-hidden className="size-6 shrink-0" />
        {/* Texto revelado no hover/foco (desktop); o aria-label garante o nome acessível. */}
        <span
          aria-hidden
          className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-[max-width] duration-300 group-hover:max-w-48 group-focus-visible:max-w-48"
        >
          {whatsappLabels.floating}
        </span>
      </motion.a>
    </aside>
  );
}
