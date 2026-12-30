interface ToolboxProps {
  label: string;
  className?: string;
}

export default function Toolbox({ label, className = "" }: ToolboxProps) {
  return (
    <svg
      viewBox="0 0 360 240"
      role="img"
      aria-label={label}
      className={className}>
      <ellipse
        cx="180"
        cy="228"
        rx="168"
        ry="9"
        fill="#0d1f49"
        opacity="0.14"
      />
      <g transform="rotate(-9 90 110)">
        <rect x="82" y="34" width="16" height="110" rx="5" fill="#e3ab68" />
        <path d="M56 14h60c12 0 18 8 20 20H56Z" fill="#59657d" />
        <rect x="48" y="12" width="14" height="26" rx="3" fill="#39424f" />
      </g>
      <g transform="rotate(5 160 110)">
        <path d="M150 60h20v84h-20Z" fill="#aab3c2" />
        <path
          d="M160 6c-20 0-32 14-30 32 1 14 12 26 30 26s29-12 30-26c1-12-4-22-13-28v24l-17 9-17-9V10c5-3 10-4 17-4Z"
          fill="#c9d0db"
        />
      </g>
      <g transform="rotate(-4 226 110)">
        <rect x="222" y="66" width="8" height="80" fill="#c9d0db" />
        <rect x="213" y="6" width="26" height="64" rx="10" fill="#2f6fd6" />
        <path d="M222 14v48M230 14v48" stroke="#1d4ea0" strokeWidth="3" />
      </g>
      <g transform="rotate(11 280 110)">
        <path d="M270 40h20v106h-20Z" fill="#f0c64a" />
        <path d="M280 40h10v106h-10Z" fill="#d6a62c" />
        <path d="M270 40l10-26 10 26Z" fill="#f6dfc0" />
        <path d="M276 24l4-10 4 10Z" fill="#20242c" />
      </g>
      <path d="M20 108h320l-8 24H28Z" fill="#8f2b14" />
      <rect x="24" y="124" width="312" height="100" rx="8" fill="#ee5b3a" />
      <path
        d="M336 132v84a8 8 0 0 1-8 8H70c150 0 240-34 266-92Z"
        fill="#cf4526"
      />
      <rect x="24" y="124" width="312" height="14" fill="#ff7d5c" />
      <rect x="150" y="152" width="60" height="30" rx="6" fill="#39424f" />
      <rect x="164" y="162" width="32" height="10" rx="5" fill="#c9d0db" />
      <g fill="#c9d0db">
        <rect x="52" y="138" width="22" height="28" rx="3" />
        <rect x="286" y="138" width="22" height="28" rx="3" />
      </g>
    </svg>
  );
}
