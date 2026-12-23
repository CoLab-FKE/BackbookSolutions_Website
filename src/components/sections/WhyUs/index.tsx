"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import Container from "@/components/ui/Container";
import Reveal, { RevealItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyUsSection } from "@/data/content";

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Parallax suave da imagem (desligado com prefers-reduced-motion).
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="porque-nos"
      ref={sectionRef}
      aria-labelledby="porque-nos-title"
      className="relative isolate overflow-hidden bg-brand-navy-950 py-20 text-white sm:py-28"
    >
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10 text-white/[0.04]" />

      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading
            number={whyUsSection.number}
            eyebrow={whyUsSection.eyebrow}
            title={whyUsSection.title}
            titleId="porque-nos-title"
            tone="dark"
          />

          <Reveal className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2">
            {whyUsSection.points.map((point) => {
              const Icon = point.icon;
              return (
                <RevealItem key={point.title} className="group bg-brand-navy-950 p-6 sm:p-8">
                  <span className="grid size-12 place-items-center border border-brand-yellow/40 text-brand-yellow transition-colors duration-300 group-hover:bg-brand-yellow group-hover:text-brand-navy">
                    <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl leading-tight font-bold uppercase">{point.title}</h3>
                  <p className="mt-2 text-white/70">{point.text}</p>
                </RevealItem>
              );
            })}
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-brand-navy-800 sm:aspect-[4/3] lg:aspect-[3/4]">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: imageY }}
              className="absolute -inset-y-[10%] inset-x-0"
            >
              <Image
                src={whyUsSection.image.src}
                alt={whyUsSection.image.alt}
                fill
                sizes="(min-width: 1440px) 520px, (min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-brand-navy-950/60 to-transparent" />
          </div>
          {/* Moldura técnica deslocada, em amarelo */}
          <div aria-hidden className="absolute -right-3 -bottom-3 -z-10 hidden size-full border border-brand-yellow/50 lg:block" />
        </div>
      </Container>
    </section>
  );
}
