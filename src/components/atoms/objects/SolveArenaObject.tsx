import ShelfObject from "./ShelfObject";

const COLORS: Record<string, string> = {
  W: "#f3f1ec",
  Y: "#f0c64a",
  R: "#d63a35",
  O: "#f5892f",
  B: "#2f6fd6",
  G: "#3fa35f",
};

/*
 * A real cube, with white up and red in front, after the scramble
 * D2 L' B' F' R' B' F U R'. To change it, apply another scramble instead of
 * picking colors, which can give edges and corners no cube has.
 * Faces read left to right, top to bottom, as seen when looking at each one.
 */
const TOP = "ORBWWWWOG";
const FRONT = "BWYYRYGWO";
const RIGHT = "RGORBYWBW";

// Each face: its stickers, their shape, and where row and column put them.
const FACES = [
  {
    stickers: TOP,
    shape: "l20.6 11.2l-20.6 11.2l-20.6-11.2Z",
    place: (row: number, col: number) => [
      100 + (col - row) * 24,
      44.8 + (col + row) * 13,
    ],
  },
  {
    stickers: FRONT,
    shape: "l20.9 11.4v24.9l-20.9-11.4Z",
    place: (row: number, col: number) => [
      26.7 + col * 24.3,
      88 + col * 13.3 + row * 29,
    ],
  },
  {
    stickers: RIGHT,
    shape: "l20.9-11.4v24.9l-20.9 11.4Z",
    place: (row: number, col: number) => [
      103.2 + col * 24.3,
      126.1 - col * 13.3 + row * 29,
    ],
  },
];

export default function SolveArenaObject() {
  return (
    <ShelfObject>
      <g className="part-hop">
        <path d="M100 40l78 42v92l-78 46-78-46V82Z" fill="#171a20" />
        {FACES.map(({ stickers, shape, place }) =>
          [...stickers].map((color, i) => {
            const [x, y] = place(Math.floor(i / 3), i % 3);
            return (
              <path
                key={`${stickers}-${i}`}
                d={`M${x.toFixed(1)} ${y.toFixed(1)}${shape}`}
                fill={COLORS[color]}
              />
            );
          }),
        )}
      </g>
    </ShelfObject>
  );
}
