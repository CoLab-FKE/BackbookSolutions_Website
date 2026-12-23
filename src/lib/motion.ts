"use client";

import { useReducedMotion, type Variants } from "motion/react";

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

/**
 * Configuração comum dos reveals ao entrar no viewport.
 * Usa margem (e não `amount`): dispara quando o topo do elemento passa 10% acima do fundo
 * do ecrã, seja qual for a altura do elemento. Com `amount`, blocos mais altos do que o ecrã
 * (ex.: a grelha do catálogo no mobile) nunca chegavam a aparecer.
 */
export const revealViewport = { once: true, margin: "0px 0px -10% 0px" } as const;

/**
 * Variantes para reveal com stagger:
 *   <motion.ul variants={container} initial="hidden" whileInView="show" viewport={revealViewport}>
 *     <motion.li variants={item} />
 * Com prefers-reduced-motion, os itens só fazem um fade curto (sem deslocamento).
 */
export function useRevealVariants(stagger = 0.08) {
  const shouldReduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: shouldReduceMotion ? 0 : stagger } },
  };

  const item: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } }
    : { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOutExpo } } };

  return { container, item, shouldReduceMotion };
}
