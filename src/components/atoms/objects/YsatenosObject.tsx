import ShelfObject from "./ShelfObject";

export default function YsatenosObject() {
  return (
    <ShelfObject>
      <path
        d="M100 54V12"
        stroke="#c9ccd2"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g className="part-flag">
        <path d="M102 13c12-6 20 6 36 0v22c-16 6-24-6-36 0Z" fill="#ee5b3a" />
      </g>
      <path d="M14 106L100 52l86 54Z" fill="#8fd0ae" />
      <path d="M100 52l86 54h-40Z" fill="#6fb592" />
      <circle cx="100" cy="88" r="9" fill="#fff" />
      <rect x="20" y="106" width="160" height="14" fill="#f3f1ec" />
      <rect x="28" y="120" width="144" height="82" fill="#1f5a45" />
      <g fill="#f3f1ec">
        <rect x="34" y="120" width="18" height="82" />
        <rect x="68" y="120" width="18" height="82" />
        <rect x="114" y="120" width="18" height="82" />
        <rect x="148" y="120" width="18" height="82" />
      </g>
      <g fill="#cfcabf">
        <rect x="46" y="120" width="6" height="82" />
        <rect x="80" y="120" width="6" height="82" />
        <rect x="126" y="120" width="6" height="82" />
        <rect x="160" y="120" width="6" height="82" />
      </g>
      <rect x="20" y="202" width="160" height="8" fill="#e6e2d9" />
      <rect x="12" y="210" width="176" height="10" fill="#f3f1ec" />
    </ShelfObject>
  );
}
