import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal, { RevealItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { aboutSection } from "@/data/content";

export default function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="border-t border-concrete-200 bg-concrete-50 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Imagem da frota: 4:3 nativo, por isso o logo 2BS do canto nunca é cortado. */}
        <Reveal className="lg:col-span-5">
          <RevealItem className="lg:sticky lg:top-28">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden bg-concrete-100">
                <Image
                  src={aboutSection.image.src}
                  alt={aboutSection.image.alt}
                  fill
                  sizes="(min-width: 1440px) 520px, (min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
              <figcaption className="flex items-center justify-between border-x border-b border-concrete-200 bg-white px-4 py-3 text-[0.68rem] font-bold tracking-[0.16em] text-steel uppercase">
                <span>{aboutSection.imageCaption}</span>
                <span aria-hidden className="h-2 w-16 hazard-stripes" />
              </figcaption>
            </figure>
          </RevealItem>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading
            number={aboutSection.number}
            eyebrow={aboutSection.eyebrow}
            title={aboutSection.title}
            titleId="sobre-title"
            description={aboutSection.text}
          />

          <Reveal className="mt-12 grid border-t border-l border-concrete-200 sm:grid-cols-2">
            {aboutSection.points.map((point, index) => (
              <RevealItem key={point.title} className="border-r border-b border-concrete-200 bg-white p-6 sm:p-8">
                <p aria-hidden className="font-display text-6xl leading-none font-bold text-brand-navy/60">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display text-2xl leading-tight font-bold text-brand-navy uppercase">
                  {point.title}
                </h3>
                <p className="mt-2 text-steel">{point.text}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
