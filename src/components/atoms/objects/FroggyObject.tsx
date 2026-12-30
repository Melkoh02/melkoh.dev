import ShelfObject from "./ShelfObject";

export default function FroggyObject() {
  return (
    <ShelfObject>
      <g transform="translate(-28 24) scale(.5)">
        <circle cx="256" cy="268" r="160" fill="#5BAE3F" />
        <ellipse
          cx="256"
          cy="348"
          rx="120"
          ry="44"
          fill="#87D86B"
          opacity="0.55"
        />
        <circle cx="190" cy="146" r="62" fill="#5BAE3F" />
        <circle cx="322" cy="146" r="62" fill="#5BAE3F" />
        <circle cx="190" cy="146" r="44" fill="#fff" />
        <circle cx="322" cy="146" r="44" fill="#fff" />
        <circle cx="190" cy="152" r="22" fill="#1a1a1a" />
        <circle cx="322" cy="152" r="22" fill="#1a1a1a" />
        <circle cx="200" cy="142" r="7" fill="#fff" />
        <circle cx="332" cy="142" r="7" fill="#fff" />
        <g className="part-blink">
          <circle cx="190" cy="146" r="46" fill="#4c9834" />
          <circle cx="322" cy="146" r="46" fill="#4c9834" />
        </g>
        <path
          d="M188 286Q256 342 324 286"
          stroke="#1F4513"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse
          cx="148"
          cy="288"
          rx="22"
          ry="14"
          fill="#F47A85"
          opacity="0.6"
        />
        <ellipse
          cx="364"
          cy="288"
          rx="22"
          ry="14"
          fill="#F47A85"
          opacity="0.6"
        />
      </g>
      <path
        d="M45 186c-18 10-22 34-10 34h42c8-14-8-36-32-34ZM155 186c18 10 22 34 10 34h-42c-8-14 8-36 32-34Z"
        fill="#4c9834"
      />
    </ShelfObject>
  );
}
