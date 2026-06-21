import { cn } from "@/lib/utils";
import { LOGO } from "@/lib/site-config";

type BrandLogoProps = {
  className?: string;
  alt?: string;
  loading?: "lazy" | "eager";
  priority?: boolean;
};

/** Consistent VISTARX logo across nav, footer, contact, and branding */
export function BrandLogo({
  className,
  alt = "VISTARX Solutions Pvt. Ltd.",
  loading = "lazy",
  priority = false,
}: BrandLogoProps) {
  return (
    <img
      src={LOGO}
      alt={alt}
      width={160}
      height={64}
      loading={loading}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn("h-auto w-auto object-contain object-left", className)}
    />
  );
}
