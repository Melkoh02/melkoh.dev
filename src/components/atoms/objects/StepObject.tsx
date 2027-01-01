import ShelfObject from "./ShelfObject";

interface StairProps {
  /** Left of the step. */
  x: number;
  height: number;
  color: string;
  shade: string;
  light: string;
}

function Stair({ x, height, color, shade, light }: StairProps) {
  return (
    <g transform={`translate(${x} ${220 - height})`}>
      <path
        d={`M0 8a8 8 0 0 1 8-8h46a8 8 0 0 1 8 8v${height - 8}H0Z`}
        fill={color}
      />
      <path d={`M50 12h12v${height - 12}H50Z`} fill={shade} />
      <path d="M0 12V8a8 8 0 0 1 8-8h46a8 8 0 0 1 8 8v4Z" fill={light} />
    </g>
  );
}

/** A finished task on top of the stairs, which goes back down to climb them. */
export default function StepObject() {
  return (
    <ShelfObject>
      <Stair
        x={7}
        height={52}
        color="#79cf9f"
        shade="#57ad7e"
        light="#9be0b9"
      />
      <Stair
        x={69}
        height={98}
        color="#74b8ee"
        shade="#4f93ca"
        light="#9dcff6"
      />
      <Stair
        x={131}
        height={144}
        color="#f1c84b"
        shade="#cfa42c"
        light="#f8dc83"
      />
      <g className="part-cross">
        <g className="part-climb">
          <rect x="136" y="24" width="52" height="52" rx="12" fill="#f4f4f2" />
          <path d="M188 34v30a12 12 0 0 1-12 12h-30Z" fill="#c9ccd2" />
          <rect x="142" y="30" width="40" height="40" rx="8" fill="#f4f4f2" />
          <path
            className="part-check"
            d="m151 51 8 8 15-17"
            fill="none"
            stroke="#1b1f27"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </ShelfObject>
  );
}
