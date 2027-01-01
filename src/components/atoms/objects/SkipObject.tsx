import ShelfObject from "./ShelfObject";

// What the display shows while the timer runs. The first one is the time it
// stops at, Feliks Zemdegs' world record of 2016, and each of the others waits
// one row further down.
const TIMES = [
  "4.73",
  "4.12",
  "3.54",
  "2.96",
  "2.37",
  "1.78",
  "1.19",
  "0.60",
  "0.00",
];
const ROW = 34;

/** Skip, a sticker that fell off a cube, hopping on a timer. */
export default function SkipObject() {
  return (
    <ShelfObject>
      <clipPath id="skip-display">
        <rect x="63" y="166" width="74" height="36" rx="7" />
      </clipPath>
      <rect x="6" y="150" width="188" height="70" rx="15" fill="#3a3f4b" />
      <path
        d="M6 200h188v5a15 15 0 0 1-15 15H21a15 15 0 0 1-15-15Z"
        fill="#262a34"
      />
      <rect x="16" y="163" width="38" height="30" rx="9" fill="#79cf9f" />
      <rect x="146" y="163" width="38" height="30" rx="9" fill="#74b8ee" />
      <rect x="63" y="163" width="74" height="33" rx="7" fill="#e4f0d8" />
      <g clipPath="url(#skip-display)">
        <g className="part-count">
          {TIMES.map((time, i) => (
            <text
              key={time}
              x="100"
              y={189 + i * ROW}
              textAnchor="middle"
              fontWeight="700"
              fontSize="26"
              fill="#1b1f27">
              {time}
            </text>
          ))}
        </g>
      </g>
      <g className="part-tap">
        <path
          d="M84 128v17M116 128v17"
          stroke="#cfa42c"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <rect x="58" y="50" width="84" height="84" rx="24" fill="#f0c64a" />
        <path
          d="M84 84v13M116 84v13"
          stroke="#1b1f27"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>
    </ShelfObject>
  );
}
