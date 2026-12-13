import Image from "next/image";
import type { IProject } from "../../types/portfolio";
import BtnPrimary from "../button/BtnPrimary";
import BtnSecondary from "../button/BtnSecondary";
import TagGroup from "../tags/TagGroup";

export interface ProjectCardProps {
  project: IProject;
  isLandscape?: boolean;
  onSeeMore?: (project: IProject) => void;
  className?: string;
}

export default function ProjectCard({
  project,
  isLandscape,
  onSeeMore,
  className = "",
}: ProjectCardProps) {
  // we use first image file name for find and apply for cover image.
  const firstImage = project.image_file_name[0];
  
  const coverSrc = firstImage
    ? firstImage.startsWith("/")
      ? firstImage
      : `/images/projects/${project.id}/${firstImage}`
    : null;

  const cardLayoutClass =
    isLandscape === true
      ? "flex-row items-stretch justify-between"
      : isLandscape === false
        ? "flex-col items-start gap-8"
        : `
          flex-col items-start gap-8
          xl:flex-row xl:items-stretch xl:justify-between
          xl:gap-0
        `;

  const imageLayoutClass =
    isLandscape === true
      ? "w-[512px]"
      : isLandscape === false
        ? "w-full h-[387px]"
        : `
          w-full h-[387px]
          xl:w-[512px] xl:h-auto
        `;

  const infoLayoutClass =
    isLandscape === true
      ? "flex-1"
      : isLandscape === false
        ? "w-full"
        : "w-full xl:flex-1";

  return (
    <article
      className={`
        relative flex
        w-full max-w-[1184px] overflow-hidden
        bg-[#ffffff0f]
        rounded-card border-3 border-[#292929]
        ${cardLayoutClass}
        ${className}
      `.trim()}
    >
      {/* Project Cover Image Section */}
      <div
        className={`
          relative shrink-0 overflow-hidden
          bg-white
          ${imageLayoutClass}
        `.trim()}
      >
        {coverSrc && (
          <Image
            src={coverSrc}
            alt={project.name}
            fill
            sizes="(min-width: 1280px) 512px, 100vw"
            className="object-cover"
          />
        )}
      </div>

      {/* Project Info Section */}
      <div
        className={`
          relative flex flex-col items-start
          min-w-0 gap-4 px-8 py-4
          ${infoLayoutClass}
        `.trim()}
      >
        {/* Catalog & Year */}
        <div
          className="
            flex items-end justify-between
            w-full
            text-italic-small whitespace-nowrap
            text-text-secondary
          "
        >
          <p>{project.catalog}</p>
          <p>{project.year}</p>
        </div>

        {/* Project Name */}
        <h3
          className="
            w-full
            text-h1-sm wrap-break-word
            text-primary-50
            sm:w-auto sm:text-h1
          "
        >
          {project.name}
        </h3>

        {/* Tech Stack Tags */}
        <TagGroup tags={project.tech_stack} tagClassName="bg-bg-secondary" />

        {/* Short Description */}
        <p
          className="
            w-full
            text-paragraph
            text-text-secondary
          "
        >
          {project.short_description}
        </p>

        {/* Action Buttons (Mobile: vertical gap-4; sm+: horizontal gap-8) */}
        <div
          className="
            flex flex-col items-start
            w-full gap-4
            sm:flex-row sm:items-end
            sm:w-auto sm:gap-8
          "
        >
          <BtnPrimary
            label="See more"
            onClick={onSeeMore ? () => onSeeMore(project) : undefined}
          />
          {project.github_link && (
            <BtnSecondary label="GitHub" href={project.github_link} />
          )}
        </div>
      </div>
    </article>
  );
}
