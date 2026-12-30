export function CoffeeBranchMotif({ className = "w-28 text-charcoal/35" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 46C42 41 72 31 112 24C135 20 156 18 172 17"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M52 38C40 24 38 11 54 6C65 17 65 29 52 38Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M53 10C53 20 53 29 52 37" stroke="currentColor" strokeWidth="1" />
      <path
        d="M88 29C96 15 109 7 123 11C117 24 104 31 88 29Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M118 13C108 19 98 25 90 28" stroke="currentColor" strokeWidth="1" />
      <path
        d="M114 24C122 39 136 47 151 43C144 30 130 22 114 24Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M146 41C135 35 125 29 116 25" stroke="currentColor" strokeWidth="1" />
      <circle cx="72" cy="41" r="6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M68 38C72 41 73 43 75 46" stroke="currentColor" strokeWidth="1" />
      <circle cx="85" cy="44" r="5.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="96" cy="36" r="5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
