import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Amarelo com texto navy: acção principal. */
        primary: "bg-brand-yellow text-brand-navy hover:bg-brand-yellow-300",
        navy: "bg-brand-navy text-white hover:bg-brand-navy-800",
        outline: "border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white",
        /** Para fundos escuros. */
        "outline-light": "border border-white/35 text-white hover:border-white hover:bg-white/10",
        whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-600",
        ghost: "text-brand-navy hover:bg-brand-navy/5",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-13 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "navy",
      size: "md",
    },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export type ButtonProps = ComponentProps<"button"> & ButtonVariantProps;

export default function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export type ButtonLinkProps = ComponentProps<"a"> & ButtonVariantProps & { external?: boolean };

/** Link com aspecto de botão. `external` abre num novo separador (ex.: WhatsApp). */
export function ButtonLink({ variant, size, className, external, ...props }: ButtonLinkProps) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a className={cn(buttonVariants({ variant, size }), className)} {...externalProps} {...props} />;
}
