import Image from "next/image";

/** Logotipo original da AEON (arquivo oficial, sem alterações de desenho). */
export function Logo({ light = false, className = "h-8 w-auto" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/images/aeon-logo-branco.png" : "/images/aeon-logo.png"}
      alt="AEON"
      width={416}
      height={149}
      priority
      className={`transition-opacity duration-300 ${className}`}
    />
  );
}
