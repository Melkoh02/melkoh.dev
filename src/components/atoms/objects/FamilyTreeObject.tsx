import ShelfObject from "./ShelfObject";

export default function FamilyTreeObject() {
  return (
    <ShelfObject>
      <g className="part-rock">
        <path d="M150 214l18 6h8L156 120Z" fill="#5c3d22" />
        <rect x="30" y="24" width="132" height="196" rx="8" fill="#a8743c" />
        <path
          d="M162 32v180a8 8 0 0 1-8 8H38l14-18h92V42l14-17c2 1 4 4 4 7Z"
          fill="#87592b"
        />
        <rect x="46" y="42" width="98" height="160" fill="#fdf3e0" />
        <ellipse cx="95" cy="118" rx="42" ry="62" fill="#d9c9a8" />
        <g transform="translate(80 128) scale(1.55)">
          <path
            d="M-22 36c0-22 6-28 20-28s20 6 20 28Z"
            fill="#7b2d26"
            transform="translate(11.5 -9)"
          />
        </g>
        <path d="M68 128V100c0-38 54-38 54 0v28Z" fill="#4a2c18" />
        <path d="M88 124h14v18a7 7 0 0 1-14 0Z" fill="#c98f68" />
        <ellipse cx="95" cy="110" rx="18" ry="22" fill="#e0a87f" />
        <path
          d="M76 108c-2-32 40-32 38 0-6-12-12-15-20-15s-13 4-18 15Z"
          fill="#4a2c18"
        />
        <path
          d="M88 119c4 4 10 4 14 0"
          stroke="#7b2d26"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="88" cy="109" r="2.2" fill="#35261b" />
        <g className="part-wink">
          <circle cx="102" cy="109" r="2.2" fill="#35261b" />
        </g>
      </g>
    </ShelfObject>
  );
}
