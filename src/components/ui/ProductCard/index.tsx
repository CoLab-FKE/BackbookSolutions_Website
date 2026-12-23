import { MessageCircle } from "lucide-react";
import Image from "next/image";
import type { Product } from "@/@types/Product";
import { catalogSection } from "@/data/content";
import { getCategoryLabel } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, productMessage } from "@/lib/whatsapp";

type ProductCardProps = {
  product: Product;
  /** Abre o modal de detalhes. */
  onOpen: (product: Product) => void;
};

export function SpecChips({ specs, className }: { specs: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {specs.map((spec) => (
        <li
          key={spec}
          className="border border-concrete-200 bg-concrete-50 px-2 py-1 text-xs font-semibold text-brand-navy"
        >
          {spec}
        </li>
      ))}
    </ul>
  );
}

export function PriceValue({ price, short = false }: { price?: number; short?: boolean }) {
  if (price !== undefined) return <>{formatPrice(price)}</>;
  return <>{short ? catalogSection.priceOnRequestShort : catalogSection.priceOnRequest}</>;
}

export default function ProductCard({ product, onOpen }: ProductCardProps) {
  const labels = catalogSection.specLabels;

  return (
    <article className="group relative flex h-full flex-col border border-concrete-200 bg-white transition-[border-color,box-shadow] duration-300 hover:border-brand-navy/30 hover:shadow-[0_28px_48px_-30px_rgba(17,30,72,0.5)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-concrete-100">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1440px) 340px, (min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
        />
        <span className="absolute bottom-0 left-0 bg-brand-navy px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.16em] text-white uppercase">
          {getCategoryLabel(product.category)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.68rem] font-bold tracking-[0.16em] text-steel uppercase">
          {labels.ref} {product.ref}
        </p>
        <h3 className="mt-1 font-display text-2xl leading-tight font-bold text-brand-navy uppercase">
          {/* Botão "esticado": o card inteiro abre o modal, sem aninhar o link do WhatsApp. */}
          <button
            type="button"
            onClick={() => onOpen(product)}
            aria-haspopup="dialog"
            className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:shadow-none focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-navy"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-steel">{product.shortDescription}</p>

        <SpecChips specs={product.specs} className="mt-4 mb-5" />

        <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-concrete-200 pt-4 text-sm">
          <div>
            <dt className="text-[0.65rem] font-bold tracking-[0.16em] text-steel">{labels.availability}</dt>
            <dd className="font-semibold">{catalogSection.availability}</dd>
          </div>
          <div>
            <dt className="text-[0.65rem] font-bold tracking-[0.16em] text-steel">{labels.price}</dt>
            <dd className={cn("font-semibold", product.price !== undefined && "font-display text-lg leading-tight")}>
              <PriceValue price={product.price} short />
            </dd>
          </div>
        </dl>

        <a
          href={buildWhatsAppUrl(productMessage(product))}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-brand-navy px-4 text-sm font-semibold text-brand-navy transition-colors duration-300 group-hover:border-whatsapp group-hover:bg-whatsapp group-hover:text-white hover:bg-whatsapp-600"
        >
          <MessageCircle aria-hidden className="size-4" />
          {catalogSection.ctaLabel}
        </a>
      </div>
    </article>
  );
}
