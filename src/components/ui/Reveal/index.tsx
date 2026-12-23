"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { revealViewport, useRevealVariants } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Atraso entre filhos directos que usem `RevealItem`. */
  stagger?: number;
};

/** Bloco que aparece ao entrar no viewport (uma só vez). */
export default function Reveal({ stagger = 0.08, children, ...props }: RevealProps) {
  const { container } = useRevealVariants(stagger);
  return (
    <motion.div variants={container} initial="hidden" whileInView="show" viewport={revealViewport} {...props}>
      {children}
    </motion.div>
  );
}

/** Filho de `Reveal`: entra em sequência (stagger). */
export function RevealItem(props: HTMLMotionProps<"div">) {
  const { item } = useRevealVariants();
  return <motion.div variants={item} {...props} />;
}
