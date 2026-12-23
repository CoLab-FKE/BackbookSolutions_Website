import { Phone } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import QuickRequestForm from "@/components/ui/QuickRequestForm";
import Reveal, { RevealItem } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { finalCta } from "@/data/content";

export default function FinalCta() {
  const [mainPhone] = siteConfig.contacts.phones;

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="relative isolate overflow-hidden bg-brand-navy text-white"
    >
      <div aria-hidden className="hazard-stripes h-3" />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10 text-white/[0.04]" />

      {/* Imagem da máquina, a sangrar para a direita no desktop */}
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[45%] lg:block">
        <Image
          src={finalCta.image.src}
          alt={finalCta.image.alt}
          fill
          sizes="45vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-brand-navy via-brand-navy/40 to-transparent" />
      </div>

      <Container className="py-20 sm:py-28">
        <Reveal className="max-w-2xl lg:max-w-[52%]">
          <RevealItem>
            <span aria-hidden className="block h-1 w-16 bg-brand-yellow" />
          </RevealItem>
          <RevealItem>
            <h2
              id="contacto-title"
              className="mt-6 font-display text-4xl leading-[0.95] font-bold tracking-tight text-balance uppercase sm:text-5xl lg:text-6xl"
            >
              {finalCta.title}
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 text-lg text-white/75">{finalCta.text}</p>
          </RevealItem>
          <RevealItem className="mt-8">
            {/* Mesmo componente do hero: a lógica do WhatsApp não é duplicada. */}
            <QuickRequestForm />
          </RevealItem>
          {mainPhone && (
            <RevealItem className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <ButtonLink href={mainPhone.href} variant="outline-light">
                <Phone aria-hidden className="size-4" />
                {finalCta.callLabel}
              </ButtonLink>
              <a href={mainPhone.href} className="text-sm font-semibold text-white/70 hover:text-white">
                {mainPhone.display}
              </a>
            </RevealItem>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
