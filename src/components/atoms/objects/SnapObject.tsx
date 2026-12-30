import ShelfObject from "./ShelfObject";

export default function SnapObject() {
  return (
    <ShelfObject>
      <rect x="18" y="96" width="164" height="124" rx="16" fill="#f3f1ec" />
      <path
        d="M182 112v92a16 16 0 0 1-16 16H40c90 0 142-40 142-108Z"
        fill="#dad6cc"
      />
      <path d="M44 96l10-30h92l10 30Z" fill="#e6e2d9" />
      <rect x="66" y="74" width="34" height="16" rx="3" fill="#39424f" />
      <rect x="112" y="74" width="24" height="16" rx="3" fill="#fff3c4" />
      <g>
        <rect x="18" y="148" width="164" height="7" fill="#74b8ee" />
        <rect x="18" y="155" width="164" height="7" fill="#79cf9f" />
        <rect x="18" y="162" width="164" height="7" fill="#f0c64a" />
        <rect x="18" y="169" width="164" height="7" fill="#ee7d5b" />
      </g>
      <circle cx="100" cy="160" r="46" fill="#39424f" />
      <circle cx="100" cy="160" r="34" fill="#1d232c" />
      <circle cx="100" cy="160" r="21" fill="#31538a" />
      <circle cx="92" cy="151" r="8" fill="#b9d8f5" />
      <circle cx="38" cy="116" r="8" fill="#ee5b5b" />
      <g className="part-flash">
        <path
          d="M124 48l6 22 20-12-12 20 22 6-22 6 12 20-20-12-6 22-6-22-20 12 12-20-22-6 22-6-12-20 20 12Z"
          fill="#fff3c4"
        />
        <circle cx="124" cy="84" r="12" fill="#fff" />
      </g>
    </ShelfObject>
  );
}
