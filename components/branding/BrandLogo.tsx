import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "horizontal" | "vertical" | "icon" | "seal";
  tone?: "dark" | "light" | "mono-dark" | "mono-light";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  decorative?: boolean;
  eager?: boolean;
  subtitle?: string;
  className?: string;
}

const SEAL_SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  xs: "h-6 w-6",
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12 sm:h-14 sm:w-14",
  xl: "h-24 w-24 sm:h-28 sm:w-28",
};

const HORIZONTAL_SEAL_CLASSES: Record<
  NonNullable<BrandLogoProps["size"]>,
  string
> = {
  xs: "h-7 w-7",
  sm: "h-8 w-8",
  md: "h-9 w-9 sm:h-10 sm:w-10",
  lg: "h-11 w-11 sm:h-12 sm:w-12",
  xl: "h-14 w-14",
};

export function BrandLogo({
  variant = "horizontal",
  tone = "dark",
  size = "md",
  decorative = false,
  eager = false,
  subtitle,
  className,
}: BrandLogoProps) {
  const onDarkSurface = tone === "light" || tone === "mono-light";
  const useHiResLogo = size === "lg" || size === "xl" || variant === "seal" || variant === "vertical";
  const src = useHiResLogo
    ? "/branding/logos/sunflora-group-logo.png"
    : "/branding/logos/sunflora-group-icon.png";

  const frameClass = cn(
    "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
    onDarkSurface
      ? "bg-white/[0.04] ring-1 ring-white/35 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.75)]"
      : "bg-white ring-1 ring-black/15 shadow-[0_6px_18px_-8px_rgba(10,10,10,0.18)]"
  );

  if (variant === "icon" || variant === "seal") {
    const dim = size === "xl" ? 112 : size === "lg" ? 64 : size === "xs" ? 24 : 40;
    return (
      <span
        className={cn(
          frameClass,
          SEAL_SIZE_CLASSES[size],
          className
        )}
      >
        <Image
          src={src}
          alt={decorative ? "" : "SUNFLORA GROUP"}
          width={dim}
          height={dim}
          loading={eager ? "eager" : undefined}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  if (variant === "vertical") {
    return (
      <span
        className={cn(
          "inline-flex flex-col items-center gap-3 text-center",
          className
        )}
      >
        <span className={cn(frameClass, "h-16 w-16 sm:h-20 sm:w-20")}>
          <Image
            src="/branding/logos/sunflora-group-logo.png"
            alt=""
            width={80}
            height={80}
            loading={eager ? "eager" : undefined}
            className="h-full w-full object-contain"
          />
        </span>
        <span className="flex flex-col items-center leading-none">
          <span
            className={cn(
              "whitespace-nowrap font-sans text-sm font-semibold uppercase tracking-[0.2em] sm:text-base",
              onDarkSurface ? "text-white" : "text-brand-black"
            )}
          >
            SUNFLORA GROUP
          </span>
          {subtitle !== "" && (
            <span
              className={cn(
                "mt-1.5 whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.26em]",
                onDarkSurface ? "text-ember" : "text-brand-orange-ink"
              )}
            >
              {subtitle ?? "Builders & Developers"}
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5 sm:gap-3", className)}>
      <span className={cn(frameClass, HORIZONTAL_SEAL_CLASSES[size])}>
        <Image
          src={src}
          alt=""
          width={size === "lg" ? 56 : 44}
          height={size === "lg" ? 56 : 44}
          loading={eager ? "eager" : undefined}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "whitespace-nowrap font-sans font-semibold uppercase tracking-[0.18em]",
            onDarkSurface ? "text-white" : "text-brand-black",
            size === "lg"
              ? "text-sm sm:text-base"
              : size === "sm"
              ? "text-[11px] sm:text-xs"
              : "text-xs sm:text-[13px]"
          )}
        >
          SUNFLORA GROUP
        </span>
        {subtitle !== "" && (
          <span
            className={cn(
              "mt-1 whitespace-nowrap font-medium uppercase tracking-[0.22em]",
              onDarkSurface ? "text-ember" : "text-brand-orange-ink",
              size === "lg" ? "text-[9.5px]" : "text-[8px] sm:text-[8.5px]"
            )}
          >
            {subtitle ?? "Builders & Developers"}
          </span>
        )}
      </span>
    </span>
  );
}
