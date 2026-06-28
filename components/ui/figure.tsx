import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A premium media frame.
 * - Pass `src` to render a real optimised photo (drop files in /public/images).
 * - Omit `src` to render an elegant branded gradient placeholder with an icon —
 *   so the design never shows a broken image before real photography is added.
 */
export function Figure({
  src,
  alt,
  gradient = "from-emerald-600 via-emerald-700 to-emerald-900",
  icon,
  label,
  className,
  rounded = "rounded-2xl",
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src?: string;
  alt: string;
  gradient?: string;
  icon?: React.ReactNode;
  label?: string;
  className?: string;
  rounded?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", rounded, className)}>
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={cn("absolute inset-0 bg-gradient-to-br", gradient)}
        >
          <div className="pattern-arabesque absolute inset-0 opacity-50" aria-hidden />
          <div
            className="absolute inset-0"
            aria-hidden
            style={{
              backgroundImage:
                "radial-gradient(at 70% 20%, rgba(255,255,255,0.25) 0px, transparent 45%), radial-gradient(at 20% 80%, rgba(0,0,0,0.25) 0px, transparent 55%)",
            }}
          />
          {icon && (
            <div className="absolute inset-0 flex items-center justify-center text-white/85">
              <div className="[&>svg]:h-16 [&>svg]:w-16">{icon}</div>
            </div>
          )}
        </div>
      )}
      {label && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5">
          <span className="font-heading text-lg font-semibold text-white drop-shadow">{label}</span>
        </div>
      )}
    </div>
  );
}
