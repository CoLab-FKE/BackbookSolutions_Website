import { Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal, { RevealItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonialsSection } from "@/data/content";
import { testimonials } from "@/data/testimonials";

// TODO: confirmar com o cliente que os depoimentos são reais (ver data/testimonials.ts).
export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="depoimentos" aria-labelledby="depoimentos-title" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          number={testimonialsSection.number}
          eyebrow={testimonialsSection.eyebrow}
          title={testimonialsSection.title}
          titleId="depoimentos-title"
        />

        <Reveal className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5" stagger={0.12}>
          {testimonials.map((testimonial, index) => (
            <RevealItem key={testimonial.id} className="h-full">
              <figure className="flex h-full flex-col border border-concrete-200 bg-concrete-50 p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-brand-navy/30 motion-reduce:hover:translate-y-0 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center bg-brand-navy text-brand-yellow">
                    <Quote aria-hidden className="size-5" />
                  </span>
                  <span aria-hidden className="font-display text-sm font-bold tracking-[0.16em] text-steel">
                    {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                  </span>
                </div>
                <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-brand-navy">
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-concrete-200 pt-4 text-sm font-bold tracking-[0.12em] text-steel uppercase">
                  <span aria-hidden className="h-px w-6 bg-brand-yellow" />
                  {testimonial.author}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
