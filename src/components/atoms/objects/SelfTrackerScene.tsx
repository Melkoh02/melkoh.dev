interface SelfTrackerSceneProps {
  label: string;
  className?: string;
}

export default function SelfTrackerScene({
  label,
  className = "",
}: SelfTrackerSceneProps) {
  return (
    <svg
      viewBox="0 0 480 320"
      role="img"
      aria-label={label}
      className={className}>
      <rect x="40" y="26" width="238" height="268" rx="26" fill="#fff" />
      <circle
        cx="159"
        cy="122"
        r="62"
        fill="none"
        stroke="#DCEBEA"
        strokeWidth="19"
      />
      <circle
        cx="159"
        cy="122"
        r="62"
        fill="none"
        stroke="#2A6A6D"
        strokeWidth="19"
        strokeLinecap="round"
        strokeDasharray="268 400"
        transform="rotate(-90 159 122)"
      />
      <path
        d="M159 148c-24-16-30-28-24-38 6-9 18-7 24 3 6-10 18-12 24-3 6 10 0 22-24 38Z"
        fill="#C2621B"
      />
      <g>
        <rect x="66" y="214" width="186" height="11" rx="5.5" fill="#DCEBEA" />
        <rect x="66" y="214" width="138" height="11" rx="5.5" fill="#00869B" />
        <rect x="66" y="237" width="186" height="11" rx="5.5" fill="#DCEBEA" />
        <rect x="66" y="237" width="92" height="11" rx="5.5" fill="#C2621B" />
        <rect x="66" y="260" width="186" height="11" rx="5.5" fill="#DCEBEA" />
        <rect x="66" y="260" width="160" height="11" rx="5.5" fill="#2A6A6D" />
      </g>
      <rect x="292" y="26" width="150" height="126" rx="24" fill="#17383a" />
      <path
        d="M308 92h26l12-34 18 62 13-28h48"
        fill="none"
        stroke="#fff"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="292" y="166" width="150" height="128" rx="24" fill="#fff" />
      <path
        d="M310 204c18 4 24 20 40 18s22 18 38 18 20 14 36 14"
        fill="none"
        stroke="#00869B"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="424" cy="254" r="7" fill="#00869B" />
      <path
        d="M310 274h114"
        stroke="#DCEBEA"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
