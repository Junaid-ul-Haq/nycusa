import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

type LogoProps = {
  variant?: "default" | "footer" | "sidebar";
  className?: string;
};

const sizes = {
  default: { width: 240, height: 64, img: "h-10 w-auto max-w-[200px] sm:h-11 sm:max-w-[240px]" },
  footer: { width: 240, height: 64, img: "h-12 w-auto max-w-[240px]" },
  sidebar: { width: 200, height: 56, img: "h-9 w-auto max-w-[180px]" },
};

export function Logo({ variant = "default", className = "" }: LogoProps) {
  const { width, height, img } = sizes[variant];

  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label={`${siteConfig.name} — Home`}
    >
      <Image
        src={siteConfig.logo.src}
        alt={siteConfig.logo.alt}
        width={width}
        height={height}
        priority={variant === "default"}
        className={`${img} object-contain object-left`}
      />
    </Link>
  );
}
