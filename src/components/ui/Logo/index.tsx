import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** `inverted` = versão branca, para fundos navy. */
  variant?: "default" | "inverted";
  className?: string;
  /** Carregar logo de imediato (header: está sempre acima da dobra). */
  eager?: boolean;
};

export default function Logo({ variant = "default", className, eager = false }: LogoProps) {
  const { logo, legalName } = siteConfig;
  return (
    <Image
      src={variant === "inverted" ? logo.inverted : logo.default}
      alt={legalName}
      width={logo.width}
      height={logo.height}
      sizes="200px"
      loading={eager ? "eager" : "lazy"}
      className={cn("h-auto w-36 lg:w-44", className)}
    />
  );
}
