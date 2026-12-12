// Pill label with a glowing dot, then a heading whose last word is set in italic serif.
export function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
}: {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
}) {
  return (
    <div className="mb-10 border-b border-border pb-8 sm:mb-14">
      <p className="pill">
        <span className="pill-dot" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-5 font-display text-4xl leading-tight font-medium sm:text-5xl">
        {title} <em className="accent-word">{accent}</em>
      </h2>
    </div>
  );
}
