import type { ITechstackGroup } from "../../types/portfolio";
import ScrollReveal from "../animation/ScrollReveal";
import TagGroup from "../tags/TagGroup";

export type { ITechstackGroup as TechStackGroup };

export interface TechStackSectionProps {
  groups: ITechstackGroup[];
  className?: string;
}

export default function TechStackSection({
  groups,
  className = "",
}: TechStackSectionProps) {
  return (
    <section
      id="tech-stack"
      className={`
        flex flex-col items-center
        w-full gap-8
        scroll-mt-28
        ${className}
      `.trim()}
    >
      <ScrollReveal>
        <h2
          className="
            text-section-title whitespace-nowrap
            text-text-secondary
          "
        >
          II. Tech Stack
        </h2>
      </ScrollReveal>

      {/* Mobile/Tablet: centered vertical stack; Desktop (xl): 3x2 grid (1184px) */}
      <div
        className="
          flex flex-col items-center
          w-full gap-16 px-4
          sm:px-16 md:px-32
          xl:grid xl:grid-cols-3 xl:items-start
          xl:max-w-[1184px] xl:mx-auto xl:px-0
        "
      >
        {groups.map((group, index) => (
          <ScrollReveal key={group.catalog} delayMs={index * 70}>
            <div
              className="
                flex flex-col items-center
                gap-4
                xl:items-start
              "
            >
              {/* Category Header with Staff-like Rules */}
              <div
                className="
                  flex flex-col items-center justify-end
                  xl:items-start
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    block w-[150px] h-[3px]
                    bg-piano-white
                  "
                />
                <h3
                  className="
                    font-serif font-light italic
                    text-[32px] leading-[38px] whitespace-nowrap
                    text-white
                  "
                >
                  {group.catalog}
                </h3>
                <span
                  aria-hidden="true"
                  className="
                    block w-[150px] h-[3px]
                    bg-piano-white
                  "
                />
              </div>

              <TagGroup
                tags={group.members}
                className="justify-center xl:justify-start"
                tagClassName="bg-bg-secondary"
              />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
