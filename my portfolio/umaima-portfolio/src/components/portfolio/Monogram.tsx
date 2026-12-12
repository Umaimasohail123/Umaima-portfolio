import { profile } from "@/lib/site-content";

// Decorative circular seal with the initials.
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <text fill="currentColor" fontSize="10" className="font-mono lowercase">
        <textPath href="#seal-circle" textLength="478">
          cyber security student · first semester · air university ·
        </textPath>
      </text>
      <text x="100" y="120" textAnchor="middle" fill="currentColor" fontSize="58" className="font-serif italic">
        {profile.initials}
      </text>
    </svg>
  );
}
