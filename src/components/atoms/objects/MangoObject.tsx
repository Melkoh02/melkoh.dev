import ShelfObject from "./ShelfObject";

export default function MangoObject() {
  return (
    <ShelfObject>
      <path
        d="M112 80c40-6 70 26 66 66-4 44-44 76-92 74-40-2-68-22-70-44-2-20 18-26 34-44 20-24 28-47 62-52Z"
        fill="#f59a23"
      />
      <path
        d="M112 80c40-6 70 26 66 66-3 32-25 58-55 69 24-26 38-60 28-94-6-20-20-34-39-41Z"
        fill="#e0532e"
      />
      <path
        d="M100 94c-20 8-24 30-42 48-12 12-24 18-24 28 0 8 10 6 20-2 24-18 44-46 46-74Z"
        fill="#ffc95c"
      />
      <g className="part-leaf">
        <path
          d="M116 84c2-12 0-20-6-28"
          stroke="#6b4a2b"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M114 64c20-28 50-26 66-12-16 24-46 30-66 12Z" fill="#4f9a5f" />
      </g>
    </ShelfObject>
  );
}
