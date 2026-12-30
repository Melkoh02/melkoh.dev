import ShelfObject from "./ShelfObject";

export default function SelfTrackerObject() {
  return (
    <ShelfObject>
      <path d="M22 220l8-32h140l8 32Z" fill="#1e4243" />
      <rect x="22" y="174" width="156" height="20" rx="8" fill="#f2f7f6" />
      <rect x="22" y="185" width="156" height="9" rx="4" fill="#cbdad8" />
      <rect x="90" y="150" width="20" height="26" fill="#1e4243" />
      <circle cx="100" cy="96" r="66" fill="#2A6A6D" />
      <path d="M150 53a66 66 0 1 1-92 93c40 14 96-20 92-93Z" fill="#205255" />
      <circle cx="100" cy="96" r="52" fill="#fff" />
      <path
        className="part-beat"
        pathLength={100}
        strokeDasharray="100"
        d="M60 98h20l11-26 16 50 11-24h22"
        fill="none"
        stroke="#2A6A6D"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </ShelfObject>
  );
}
