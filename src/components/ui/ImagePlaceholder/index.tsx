import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  icon: LucideIcon;
  className?: string;
};

/**
 * Placeholder neutro para imagens que ainda não existem (nunca uma imagem partida).
 * Ocupa o espaço do contentor pai: usar dentro de um elemento com tamanho definido.
 */
export default function ImagePlaceholder({ icon: Icon, className }: ImagePlaceholderProps) {
  return (
    <div
      aria-hidden
      className={cn("relative grid size-full place-items-center overflow-hidden bg-concrete-100 text-brand-navy", className)}
    >
      <div className="bg-grid absolute inset-0 text-brand-navy/[0.06] [background-size:32px_32px]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-concrete-200/80 to-transparent" />
      <span className="relative grid size-20 place-items-center border border-brand-navy/15 bg-concrete-50">
        <Icon className="size-9 text-brand-navy/70" strokeWidth={1.5} />
      </span>
    </div>
  );
}
