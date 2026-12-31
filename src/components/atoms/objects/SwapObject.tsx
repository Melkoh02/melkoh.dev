import ShelfObject from "./ShelfObject";

interface BlockProps {
  /** Left and top of the block. */
  x: number;
  y: number;
  color: string;
  shade: string;
  label: string;
}

/** A toy block with the name of a file format. */
function Block({ x, y, color, shade, label }: BlockProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="86" height="86" rx="13" fill={color} />
      <path d="M86 12v61a13 13 0 0 1-13 13H12Z" fill={shade} />
      <rect x="8" y="8" width="70" height="70" rx="8" fill={color} />
      <text
        x="43"
        y="52"
        textAnchor="middle"
        fontWeight="700"
        fontSize="25"
        fill="#1b1f27">
        {label}
      </text>
    </g>
  );
}

export default function SwapObject() {
  return (
    <ShelfObject>
      <Block x={12} y={134} color="#79cf9f" shade="#57ad7e" label="MP3" />
      <Block x={102} y={134} color="#6fd0d6" shade="#4aabb2" label="PDF" />
      <g className="part-lift">
        <g className="part-old">
          <Block x={57} y={48} color="#f4f4f2" shade="#c9ccd2" label="PNG" />
        </g>
        <g className="part-new">
          <Block x={57} y={48} color="#74b8ee" shade="#4f93ca" label="WebP" />
        </g>
      </g>
    </ShelfObject>
  );
}
