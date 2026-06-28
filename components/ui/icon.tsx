import {
  ShieldCheck,
  BadgeDollarSign,
  Users,
  Hotel,
  Headphones,
  PlaneTakeoff,
  MoonStar,
  Globe2,
  type LucideProps,
} from "lucide-react";

/** Custom Kaaba glyph (lucide has no Kaaba icon). */
export function Kaaba(props: LucideProps) {
  const { className, ...rest } = props;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...rest}
    >
      <path d="M12 2 3 6.5v11L12 22l9-4.5v-11L12 2Z" />
      <path d="M3 6.5 12 11l9-4.5" />
      <path d="M12 11v11" />
      <path d="M3 9.5h18" strokeWidth={2.25} className="opacity-90" />
    </svg>
  );
}

const registry = {
  ShieldCheck,
  BadgeDollarSign,
  Users,
  Hotel,
  Headphones,
  PlaneTakeoff,
  MoonStar,
  Globe2,
  Kaaba,
} as const;

export type IconName = keyof typeof registry;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = registry[name as IconName] ?? Globe2;
  return <Cmp {...props} />;
}
