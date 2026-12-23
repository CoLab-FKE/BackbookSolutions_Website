import { ArrowRight, Building2, MessageCircle, Tractor } from "lucide-react";
import Image from "next/image";
import type { Service, ServiceArea, ServiceCta } from "@/@types/Service";
import { ButtonLink } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Reveal, { RevealItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { servicesSection } from "@/data/content";
import { featuredServices, secondaryServices, secondaryServicesGroup } from "@/data/services";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, serviceMessage } from "@/lib/whatsapp";

const areaLabels: Record<ServiceArea, string> = {
  terreno: servicesSection.terrainLabel,
  escritorio: servicesSection.officeLabel,
};

function AreaTag({ area, index, tone = "light" }: { area: ServiceArea; index: number; tone?: "light" | "dark" }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 text-[0.68rem] font-bold tracking-[0.18em] uppercase",
        tone === "dark" ? "text-white/70" : "text-steel",
      )}
    >
      <span aria-hidden className="size-1.5 bg-brand-yellow" />
      {String(index + 1).padStart(2, "0")} · {areaLabels[area]}
    </p>
  );
}

function ServiceCtaLink({ cta, tone = "light" }: { cta: ServiceCta; tone?: "light" | "dark" }) {
  if (cta.type === "anchor") {
    return (
      <ButtonLink href={cta.href} variant={tone === "dark" ? "primary" : "navy"} className="group">
        {cta.label}
        <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </ButtonLink>
    );
  }
  return (
    <ButtonLink href={buildWhatsAppUrl(serviceMessage(cta.subject))} external variant={tone === "dark" ? "primary" : "navy"}>
      <MessageCircle aria-hidden className="size-4" />
      {cta.label}
    </ButtonLink>
  );
}

/** "Terreno ↔ Escritório": resume visualmente a proposta de um só parceiro. */
function AreaBridge() {
  return (
    <div aria-hidden className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-brand-navy uppercase">
      <span className="flex items-center gap-2">
        <Tractor className="size-4" /> {servicesSection.terrainLabel}
      </span>
      <span className="relative h-px w-16 bg-brand-navy/30">
        <span className="absolute top-1/2 left-1/2 size-2 -translate-1/2 rotate-45 bg-brand-yellow" />
      </span>
      <span className="flex items-center gap-2">
        <Building2 className="size-4" /> {servicesSection.officeLabel}
      </span>
    </div>
  );
}

function FeaturedLarge({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  return (
    <article className="group relative isolate flex h-full min-h-[460px] flex-col justify-end overflow-hidden bg-brand-navy-950 text-white lg:min-h-[620px]">
      {service.image ? (
        <Image
          src={service.image}
          alt={service.imageAlt ?? ""}
          fill
          sizes="(min-width: 1440px) 800px, (min-width: 1024px) 58vw, 100vw"
          className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <ImagePlaceholder icon={Icon} className="absolute inset-0 -z-10" />
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-brand-navy-950 via-brand-navy-950/70 to-brand-navy-950/0"
      />

      <div className="flex flex-col gap-4 p-6 sm:p-10">
        <AreaTag area={service.area} index={index} tone="dark" />
        <h3 className="max-w-xl font-display text-3xl leading-none font-bold uppercase sm:text-5xl">{service.title}</h3>
        <p className="max-w-xl text-base text-white/80 sm:text-lg">{service.description}</p>
        {service.cta && (
          <div className="mt-2">
            <ServiceCtaLink cta={service.cta} tone="dark" />
          </div>
        )}
      </div>
      <div aria-hidden className="hazard-stripes h-1.5" />
    </article>
  );
}

function FeaturedCard({ service, index, layout }: { service: Service; index: number; layout: "stacked" | "row" }) {
  const Icon = service.icon;
  const stacked = layout === "stacked";
  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden border border-concrete-200 bg-white",
        !stacked && "sm:flex-row",
      )}
    >
      <div className={cn("relative shrink-0", stacked ? "aspect-[16/8]" : "aspect-[16/8] sm:aspect-auto sm:w-2/5")}>
        {service.image ? (
          <Image
            src={service.image}
            alt={service.imageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        ) : (
          <ImagePlaceholder icon={Icon} />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
        <AreaTag area={service.area} index={index} />
        <h3 className="font-display text-2xl leading-none font-bold text-brand-navy uppercase sm:text-3xl">
          {service.title}
        </h3>
        <p className="text-steel">{service.description}</p>
        {service.cta && (
          <div className="mt-auto pt-3">
            <ServiceCtaLink cta={service.cta} />
          </div>
        )}
      </div>
    </article>
  );
}

function SecondaryServices({ index }: { index: number }) {
  if (secondaryServices.length === 0) return null;
  const GroupIcon = secondaryServicesGroup.icon;

  return (
    <article className="relative grid overflow-hidden bg-brand-navy text-white lg:grid-cols-12">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 text-white/[0.04]" />

      <div className="relative flex flex-col gap-4 border-b border-white/10 p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
        <AreaTag area="escritorio" index={index} tone="dark" />
        <h3 className="flex items-center gap-3 font-display text-2xl leading-none font-bold uppercase sm:text-3xl">
          <GroupIcon aria-hidden className="size-6 text-brand-yellow" />
          {secondaryServicesGroup.title}
        </h3>
        <p className="text-white/75">{secondaryServicesGroup.description}</p>
        <div className="mt-auto pt-2">
          <ButtonLink
            href={buildWhatsAppUrl(serviceMessage(secondaryServicesGroup.cta.subject))}
            external
            variant="outline-light"
          >
            <MessageCircle aria-hidden className="size-4" />
            {secondaryServicesGroup.cta.label}
          </ButtonLink>
        </div>
      </div>

      <ul className="relative grid divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8">
        {secondaryServices.map((service) => {
          const Icon = service.icon;
          return (
            <li key={service.id} className="flex flex-col gap-3 p-6 sm:p-8">
              <Icon aria-hidden className="size-7 text-brand-yellow" strokeWidth={1.75} />
              <h4 className="font-display text-xl leading-tight font-bold uppercase">{service.title}</h4>
              <p className="text-sm text-white/70">{service.description}</p>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export default function Services() {
  const [main, second, ...others] = featuredServices;

  return (
    <section id="servicos" aria-labelledby="servicos-title" className="relative bg-concrete-50 py-20 sm:py-28">
      <Container>
        <SectionHeading
          number={servicesSection.number}
          eyebrow={servicesSection.eyebrow}
          title={servicesSection.title}
          titleId="servicos-title"
          action={<AreaBridge />}
        />

        <Reveal className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
          {main && (
            <RevealItem className="lg:col-span-7 lg:row-span-2">
              <FeaturedLarge service={main} index={0} />
            </RevealItem>
          )}
          {second && (
            <RevealItem className="lg:col-span-5">
              <FeaturedCard service={second} index={1} layout="stacked" />
            </RevealItem>
          )}
          {others.map((service, i) => (
            <RevealItem key={service.id} className="lg:col-span-5">
              <FeaturedCard service={service} index={i + 2} layout="row" />
            </RevealItem>
          ))}
          <RevealItem className="lg:col-span-12">
            <SecondaryServices index={featuredServices.length} />
          </RevealItem>
        </Reveal>
      </Container>
    </section>
  );
}
