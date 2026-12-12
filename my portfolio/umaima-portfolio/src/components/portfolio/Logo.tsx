import { profile } from "@/lib/site-content";

// Profile logo: a shield (security theme) carrying the initials.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label={`${profile.name} logo`}
    >
      <path
        d="M32 4 L56 12 V30 C56 46 46 56 32 61 C18 56 8 46 8 30 V12 Z"
        fill="var(--card)"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 9 L51 15.5 V30 C51 43 43 51.5 32 56 C21 51.5 13 43 13 30 V15.5 Z"
        fill="none"
        stroke="var(--primary)"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fill="var(--primary)"
        fontSize="22"
        fontFamily="'Instrument Serif', Georgia, serif"
        fontStyle="italic"
      >
        {profile.initials}
      </text>
    </svg>
  );
}
