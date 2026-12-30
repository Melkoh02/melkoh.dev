import ShelfObject from "./ShelfObject";

export default function SnipObject() {
  return (
    <ShelfObject>
      <g transform="rotate(-14 34 92)">
        <g className="part-clap">
          <rect x="24" y="58" width="152" height="30" rx="4" fill="#f4f4f2" />
          <path
            d="M44 58h24l-18 30H26ZM92 58h24l-18 30H74ZM140 58h24l-18 30h-24Z"
            fill="#20242c"
          />
        </g>
      </g>
      <rect x="24" y="92" width="152" height="128" rx="6" fill="#2b303a" />
      <path d="M176 98v116a6 6 0 0 1-6 6H60Z" fill="#20242c" />
      <rect x="24" y="92" width="152" height="26" fill="#f4f4f2" />
      <path
        d="M34 92h24l16 26H50ZM82 92h24l16 26H98ZM130 92h24l16 26h-24Z"
        fill="#20242c"
      />
      <rect x="40" y="136" width="56" height="26" rx="4" fill="#74b8ee" />
      <rect x="100" y="136" width="34" height="26" rx="4" fill="#f0c64a" />
      <rect x="40" y="168" width="106" height="26" rx="4" fill="#79cf9f" />
      <circle cx="34" cy="90" r="5" fill="#c9ccd2" />
    </ShelfObject>
  );
}
