"use client";

import { MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Product } from "@/@types/Product";
import { ButtonLink } from "@/components/ui/Button";
import { PriceValue, SpecChips } from "@/components/ui/ProductCard";
import { catalogSection } from "@/data/content";
import { getCategoryLabel } from "@/data/products";
import { buildWhatsAppUrl, productMessage } from "@/lib/whatsapp";

type ProductModalProps = {
  product: Product | null;
  onClose: () => void;
};

/**
 * Detalhes do produto num <dialog> nativo: foco preso no modal, Escape para fechar
 * e backdrop são tratados pelo browser. Drawer em baixo no mobile, centrado no desktop.
 */
export default function ProductModal({ product, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const labels = catalogSection.specLabels;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && !dialog.open) dialog.showModal();
    if (!product && dialog.open) dialog.close();

    // Bloqueia o scroll da página enquanto o modal está aberto.
    document.documentElement.style.overflow = product ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [product]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // Clique no backdrop (fora do conteúdo) fecha o modal.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      aria-labelledby="product-modal-title"
      className="open:animate-fade-up m-auto max-h-[92svh] w-[min(100%-2rem,64rem)] overflow-hidden bg-white p-0 text-brand-navy backdrop:bg-brand-navy-950/75 backdrop:backdrop-blur-sm max-sm:mb-0 max-sm:w-full max-sm:max-w-none max-sm:max-h-[90svh]"
    >
      {/* Primeiro no DOM: recebe o foco quando o modal abre. */}
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label={catalogSection.closeLabel}
        className="absolute top-3 right-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-white/95 text-brand-navy shadow-md transition-colors hover:bg-brand-yellow"
      >
        <X aria-hidden className="size-5" />
      </button>

      {product && (
        <div className="grid max-h-[inherit] overflow-y-auto md:grid-cols-2 md:overflow-hidden">
          <div className="relative aspect-[4/3] bg-concrete-100 md:aspect-auto md:min-h-[520px]">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(min-width: 768px) 512px, 100vw"
              className="object-cover"
              style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
            />
            <span className="absolute bottom-1.5 left-0 bg-brand-navy px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.16em] text-white uppercase">
              {getCategoryLabel(product.category)}
            </span>
            <div aria-hidden className="hazard-stripes absolute inset-x-0 bottom-0 h-1.5" />
          </div>

          <div className="flex flex-col gap-5 p-6 sm:p-8 md:max-h-[92svh] md:overflow-y-auto">
            <div className="pr-10">
              <p className="text-[0.68rem] font-bold tracking-[0.16em] text-steel uppercase">
                {labels.ref} {product.ref}
              </p>
              <h2
                id="product-modal-title"
                className="mt-1 font-display text-3xl leading-none font-bold uppercase sm:text-4xl"
              >
                {product.name}
              </h2>
            </div>

            <p className="text-steel">{product.description}</p>
            <SpecChips specs={product.specs} />

            <dl className="divide-y divide-concrete-200 border-y border-concrete-200 text-sm">
              {[
                [labels.ref, product.ref],
                [labels.category, getCategoryLabel(product.category)],
                [labels.availability, catalogSection.availability],
              ].map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[0.68rem] font-bold tracking-[0.16em] text-steel">{term}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[0.68rem] font-bold tracking-[0.16em] text-steel">{labels.price}</dt>
                <dd className="text-right font-display text-lg leading-tight font-bold">
                  <PriceValue price={product.price} />
                </dd>
              </div>
            </dl>

            <ButtonLink
              href={buildWhatsAppUrl(productMessage(product))}
              external
              variant="whatsapp"
              size="lg"
              className="w-full"
            >
              <MessageCircle aria-hidden className="size-5" />
              {catalogSection.ctaLabel}
            </ButtonLink>

            <p className="text-xs text-steel">{catalogSection.legalNote}</p>
          </div>
        </div>
      )}

    </dialog>
  );
}
