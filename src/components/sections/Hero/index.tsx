"use client";

import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import QuickRequestForm from "@/components/ui/QuickRequestForm";
import { catalogSection, hero } from "@/data/content";
import { cn } from "@/lib/utils";

/** Atraso das animações CSS de entrada (ver globals.css). */
function delay(ms: number): CSSProperties {
  return { animationDelay: `${ms}ms` };
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Parallax leve na imagem ao fazer scroll (desligado com prefers-reduced-motion).
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-brand-navy-950 text-white"
    >
      {/* Grelha técnica de fundo */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10 text-white/[0.045]" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-brand-navy lg:block"
      />

      <Container className="grid gap-12 pt-28 pb-14 sm:pt-32 lg:min-h-[min(100svh,960px)] lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-32 lg:pb-20">
        {/* Texto */}
        <div className="lg:col-span-6">
          <p
            className="animate-fade-up flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-yellow sm:text-[0.8rem]"
            style={delay(0)}
          >
            <span aria-hidden className="h-px w-8 bg-brand-yellow" />
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[2.6rem] leading-[0.92] font-bold tracking-tight uppercase sm:text-6xl lg:text-[3.9rem] xl:text-7xl 2xl:text-[5.25rem]"
          >
            {hero.titleLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span
                  className={cn("animate-reveal-up block", index === 1 && "text-brand-yellow")}
                  style={delay(80 + index * 140)}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
            style={delay(320)}
          >
            {hero.subtitle}
          </p>

          <div className="animate-fade-up mt-8" style={delay(420)}>
            <QuickRequestForm />
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={hero.secondaryCta.href} variant="outline-light" size="md" className="group">
                {hero.secondaryCta.label}
                <ArrowDown
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </ButtonLink>
              <p className="text-sm text-white/60">{catalogSection.priceOnRequest}</p>
            </div>
          </div>
        </div>

        {/* Imagem + chips */}
        <div className="relative lg:col-span-6 lg:pl-6">
          <motion.div style={shouldReduceMotion ? undefined : { y: imageY }} className="relative">
            <div className="animate-clip-open relative aspect-[4/3] overflow-hidden bg-brand-navy-800 sm:aspect-[16/11] lg:aspect-auto lg:h-[min(70vh,640px)]">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                priority
                sizes="(min-width: 1440px) 680px, (min-width: 1024px) 48vw, 100vw"
                className="object-cover object-[55%_50%]"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-brand-navy-950/80 to-transparent"
              />
              {/* Etiqueta tipo ficha técnica */}
              <dl className="absolute right-0 bottom-0 flex divide-x divide-white/20 border-t border-l border-white/20 bg-brand-navy-950/70 text-[0.68rem] backdrop-blur-sm">
                <div className="px-3 py-2">
                  <dt className="font-bold tracking-[0.16em] text-white/55">{catalogSection.specLabels.ref}</dt>
                  <dd className="font-semibold">{hero.imageRef}</dd>
                </div>
                <div className="px-3 py-2">
                  <dt className="font-bold tracking-[0.16em] text-white/55">
                    {catalogSection.specLabels.category}
                  </dt>
                  <dd className="font-semibold">{hero.imageCaption}</dd>
                </div>
              </dl>
            </div>
            <div aria-hidden className="hazard-stripes h-2" />
          </motion.div>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:block">
            {hero.chips.map((chip, index) => {
              const Icon = chip.icon;
              return (
                <li
                  key={chip.title}
                  className={cn(
                    "animate-fade-up flex gap-4 border-l-4 border-brand-yellow bg-white p-4 text-brand-navy shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] lg:absolute lg:max-w-72",
                    index === 0 ? "lg:-bottom-6 lg:-left-6" : "lg:top-8 lg:-right-4",
                  )}
                  style={delay(700 + index * 160)}
                >
                  <span className="grid size-10 shrink-0 place-items-center bg-brand-navy text-brand-yellow">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-bold tracking-[0.16em] text-steel uppercase">
                      {String(index + 1).padStart(2, "0")} · {chip.label}
                    </p>
                    <p className="mt-0.5 font-display text-lg leading-tight font-bold uppercase">{chip.title}</p>
                    <p className="mt-1 text-sm text-steel">{chip.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
