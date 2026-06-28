import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label={`${siteConfig.name} logo`}
    >
      <defs>
        <linearGradient id="midas-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e6c65f" />
          <stop offset="55%" stopColor="#c9a227" />
          <stop offset="100%" stopColor="#a8851a" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill="currentColor" />
      <circle cx="24" cy="24" r="23" fill="none" stroke="url(#midas-gold)" strokeWidth="1.5" />
      {/* crescent */}
      <path
        d="M30 13a12 12 0 1 0 0 22 9.5 9.5 0 1 1 0-22Z"
        fill="url(#midas-gold)"
      />
      {/* star */}
      <path
        d="M33.5 20.2l1.1 2.4 2.6.3-1.95 1.8.55 2.6-2.3-1.3-2.3 1.3.55-2.6L29.8 23l2.6-.3 1.1-2.5Z"
        fill="url(#midas-gold)"
      />
    </svg>
  );
}

export function Logo({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const titleColor = variant === "light" ? "text-white" : "text-emerald-900";
  const subColor = variant === "light" ? "text-gold-300" : "text-gold-600";
  const markColor = variant === "light" ? "text-white" : "text-emerald-800";
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <LogoMark className={`h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105 ${markColor}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-heading text-xl font-bold tracking-tight ${titleColor}`}>
          Midas
        </span>
        <span className={`text-[0.62rem] font-semibold uppercase tracking-[0.28em] ${subColor}`}>
          Travel &amp; Tours
        </span>
      </span>
    </Link>
  );
}
