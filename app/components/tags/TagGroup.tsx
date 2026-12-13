import TagCompo from "./TagCompo";

export interface TagGroupProps {
  tags: string[];
  gradient?: boolean;
  className?: string;
  tagClassName?: string;
}

export default function TagGroup({
  tags,
  gradient = false,
  className = "",
  tagClassName = "",
}: TagGroupProps) {
  if (gradient) {
    return (
      <div
        className={`
          relative w-full
          overflow-hidden
          ${className}
        `.trim()}
      >
        <ul
          className="
            flex flex-nowrap items-center
            gap-2.5 pr-16
            overflow-x-auto
          "
        >
          {tags.map((tag, index) => (
            <li key={`${tag}-${index}`} className="shrink-0">
              <TagCompo label={tag} className={tagClassName} />
            </li>
          ))}
        </ul>

        {/* Right-edge fade overlay (Figma TechStack Gradient=True) */}
        <div
          aria-hidden="true"
          className="
            absolute inset-y-0 right-0
            w-16
            bg-gradient-to-l from-bg-secondary from-60% to-bg-secondary/0
            pointer-events-none
          "
        />
      </div>
    );
  }

  return (
    <ul
      className={`
        flex flex-wrap items-center
        gap-2.5
        ${className}
      `.trim()}
    >
      {tags.map((tag, index) => (
        <li key={`${tag}-${index}`}>
          <TagCompo label={tag} className={tagClassName} />
        </li>
      ))}
    </ul>
  );
}
