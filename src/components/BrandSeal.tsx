interface BrandSealProps {
  variant?: "dark" | "light" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "h-12 w-12", text: "text-[6px] leading-[1.08]", ring: "border-[1.5px]" },
  md: { box: "h-16 w-16", text: "text-[8px] leading-[1.06]", ring: "border-2" },
  lg: { box: "h-28 w-28", text: "text-[13.5px] leading-[1.05]", ring: "border-[3px]" },
} as const;

export function BrandSeal({
  variant = "dark",
  size = "md",
  className = "",
}: BrandSealProps) {
  const s = SIZE_MAP[size];
  const colorStyles =
    variant === "dark"
      ? "bg-charcoal text-plaster border-charcoal"
      : variant === "light"
        ? "bg-plaster text-charcoal border-plaster"
        : "bg-transparent text-espresso-ink border-espresso-ink";

  return (
    <span
      className={`inline-flex shrink-0 flex-col items-center justify-center rounded-full text-center font-sans font-extrabold uppercase tracking-[0.04em] select-none ${s.box} ${s.ring} ${s.text} ${colorStyles} ${className}`}
      aria-label="The Melbourne Roastery emblem"
      role="img"
    >
      <span>The</span>
      <span>Melbourne</span>
      <span>Roastery</span>
    </span>
  );
}
