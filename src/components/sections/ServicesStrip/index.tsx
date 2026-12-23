import { marqueeItems, marqueeLabel } from "@/data/content";

/**
 * Faixa marquee contínua com as categorias e serviços.
 * A lista é renderizada duas vezes para o loop ser contínuo (animação em globals.css).
 * Leitores de ecrã lêem só a lista escondida; a parte animada é decorativa.
 * Com prefers-reduced-motion a faixa fica parada.
 */
export default function ServicesStrip() {
  return (
    <section aria-label={marqueeLabel} className="overflow-hidden border-y border-brand-navy bg-brand-yellow text-brand-navy">
      <ul className="sr-only">
        {marqueeItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div aria-hidden className="animate-marquee flex w-max hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {marqueeItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-6 py-3.5 pl-6 font-display text-xl font-bold tracking-wide whitespace-nowrap uppercase sm:py-4 sm:text-2xl"
              >
                {item}
                <span className="size-2 rotate-45 bg-brand-navy" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
