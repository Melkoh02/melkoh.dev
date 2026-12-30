import ShelfObject from "./ShelfObject";

export default function GamesObject() {
  return (
    <ShelfObject>
      <g transform="translate(-101 -8) scale(.648 .634)">
        <path
          d="M186 360V205C186 100 244 48 310 48s124 52 124 157v155Z"
          fill="#f0502b"
        />
        <path
          d="M181 192C172 84 236 22 310 22s138 62 129 170c-25-60-65-74-129-74s-104 14-129 74Z"
          fill="#1c1022"
        />
        <circle cx="264" cy="236" r="32" fill="#fff" />
        <circle cx="356" cy="236" r="32" fill="#fff" />
        <g className="part-look">
          <circle cx="270" cy="221" r="15" fill="#1c1022" />
          <circle cx="350" cy="221" r="15" fill="#1c1022" />
        </g>
        <path
          d="M280 302c18 17 42 17 60 0"
          fill="none"
          stroke="#1c1022"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </g>
      <g transform="rotate(-5 100 74)">
        <rect x="24" y="48" width="152" height="54" rx="10" fill="#1c1022" />
        <rect x="29" y="53" width="142" height="44" rx="6" fill="#fff" />
        <text
          x="100"
          y="84"
          textAnchor="middle"
          fontFamily="Anybody, sans-serif"
          fontWeight="900"
          fontSize="25"
          fill="#1c1022">
          Penguin
        </text>
      </g>
    </ShelfObject>
  );
}
