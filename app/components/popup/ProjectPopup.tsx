"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { IProject, IProjectDetails } from "../../types/portfolio";
import BtnPrimary from "../button/BtnPrimary";
import BtnSecondary from "../button/BtnSecondary";
import TagGroup from "../tags/TagGroup";

export interface ProjectPopupProps {
  project: IProject;
  details?: IProjectDetails;

  // isOpen is always true when it on projects.tsx 
  // cause of it rely on "selectedProject" that is can be null
  // so if it null, it won't show.

  // so ai designed for manual testing
  // when it not rely on "selectedProject", it can be enable or disable
  // by this "isOpen"
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

function resolveProjectImage(projectId: string, fileName: string): string {
  // if it is fileName with exact path, use filename instead of image file in public/images/projects/...
  return fileName.startsWith("/")
    ? fileName
    : `/images/projects/${projectId}/${fileName}`;
}

export default function ProjectPopup({
  project,
  details,
  isOpen,
  onClose,
  className = "",
}: ProjectPopupProps) {

  const projectDetails = details ?? project.details;
  // for navigation image carousel
  const [currentPage, setCurrentPage] = useState(0);

  // total pages
  const totalPages = project.image_file_name.length;

  // page swipe index for carousel (begin 0 to totalPage-1)
  const activePage = Math.min(currentPage, Math.max(0, totalPages - 1));

  const slideOffset = activePage + 1;
  const isFirstPage = activePage <= 0;
  const isLastPage = activePage >= totalPages - 1;

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(0, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1));
  };

  useEffect(() => {
    if (!isOpen) return;

    // keyboard support for image preview carousel
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && totalPages > 1) {
        setCurrentPage((prev) => Math.max(0, prev - 1));
      } else if (event.key === "ArrowRight" && totalPages > 1) {
        setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, totalPages]);

  // GUARD "isOpen"
  if (!isOpen) {
    return null;
  }

  const detailSections = [
    {
      id: "overview",
      title: "Project Overview",
      content: projectDetails.overview,
    },
    {
      id: "role",
      title: "My role in this project",
      content: projectDetails.role,
    },
    {
      id: "learned",
      title: "What I learned in this project",
      content: projectDetails.learned,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-popup-title"
      className={`
        fixed inset-0 z-50
        flex flex-col items-center justify-center
        px-3 py-6
        sm:px-8 sm:py-16
        ${className}
      `.trim()}
    >
      {/* Blurred Backdrop */}
      {/* Can close popup overlay */}
      <button
        type="button"
        aria-label="Close project details"
        onClick={onClose}
        className="
          absolute inset-0
          bg-black/50 backdrop-blur-[4px]
          cursor-pointer
        "
      />

      {/* Popup Details Modal Frame */}
      <div
        className="
          relative flex flex-col
          w-full max-w-[1184px] h-full max-h-[896px]
          overflow-hidden
          bg-bg-secondary
          rounded-card border-3 border-[#858585]
        "
      >
        {/* Scrollable Content Area */}
        <div
          className="
            relative flex-1 min-h-0
            px-4
            sm:px-8
            overflow-y-auto overflow-x-clip
          "
        >
          <div
            className="
              flex flex-col items-start
              w-full gap-4 pb-24
            "
          >
            {/* Sticky Back Navigation */}
            <div
              className="
                sticky top-0 z-20
                flex items-end justify-start
                w-full pt-8 pl-1
                pointer-events-none
              "
            >
              <button
                type="button"
                onClick={onClose}
                className="
                  inline-flex items-center justify-center
                  gap-2 p-2
                  bg-bg-secondary text-text-primary
                  text-nav-back whitespace-nowrap
                  rounded-navlink
                  duration-100 ease-out transition-colors
                  cursor-pointer select-none pointer-events-auto
                  hover:text-primary-50
                "
              >
                <i aria-hidden="true" className="bi bi-arrow-left" />
                <span>back to home</span>
              </button>
            </div>

            {/* Project Title */}
            <h2
              id="project-popup-title"
              className="
                w-full
                text-text-primary
                text-h1-sm
                sm:text-h1
              "
            >
              {project.name}
            </h2>

            {/* Grid Summary (Tech Stack / Catalogs / Built in) */}
            <div
              className="
                grid grid-cols-1
                w-full gap-6
                md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)_minmax(0,1fr)]
              "
            >
              {/* Tech Stack Column */}
              <div
                className="
                  flex flex-col items-start
                  min-w-0 gap-2.5
                "
              >
                <div
                  className="
                    flex items-center
                    gap-2.5
                    text-text-primary
                    text-label whitespace-nowrap
                  "
                >
                  <i
                    aria-hidden="true"
                    className="bi bi-code-slash text-[16px]"
                  />
                  <span>Tech stack</span>
                </div>

                <TagGroup tags={project.tech_stack} gradient />
              </div>

              {/* Catalogs Column */}
              <div
                className="
                  flex flex-col items-start
                  gap-2.5
                "
              >
                <div
                  className="
                    flex items-center
                    gap-2.5
                    text-text-primary
                    text-label whitespace-nowrap
                  "
                >
                  <i
                    aria-hidden="true"
                    className="bi bi-code-slash text-[16px]"
                  />
                  <span>Catalogs</span>
                </div>

                <p
                  className="
                    text-white
                    text-paragraph
                  "
                >
                  {project.catalog}
                </p>
              </div>

              {/* Built In Column */}
              <div
                className="
                  flex flex-col items-start
                  gap-2.5
                "
              >
                <div
                  className="
                    flex items-center
                    gap-2.5
                    text-text-primary
                    text-label whitespace-nowrap
                  "
                >
                  <i
                    aria-hidden="true"
                    className="bi bi-code-slash text-[16px]"
                  />
                  <span>Built in</span>
                </div>

                <p
                  className="
                    text-white
                    text-paragraph
                  "
                >
                  {project.year}
                </p>
              </div>
            </div>

            {/* 16:9 Image Carousel (Prev / Next Button Controlled) */}
            {totalPages > 0 && (
              <div
                aria-roledescription="carousel"
                aria-label={`${project.name} gallery`}
                className="
                  relative w-full
                  overflow-hidden
                "
              >
                {/* Inside this, it had lists of images here. */}
                <div
                  className="
                    flex flex-nowrap items-center
                    w-full gap-4
                    duration-300 ease-out transition-transform
                  "
                  // See more on : TASK.md "Equation for UI Calculating" that show equation for image carousel.
                  // 960px is width of image (can be scale from 0px to 960px responsive.)
                  // 50% - min(960px, 100%) / 2 is move in x-axis width 50% of parent and back "image size / 2" step
                  // (for dummy image move that to left for fix real image to center)
                  // (min(960px, 100%) + 4rem)) is increase by slideOffset that is (current_index+1)
                  style={{
                    transform: `translateX(calc(50% - min(960px, 100%) / 2 - ${slideOffset} * (min(960px, 100%) + 1rem)))`,
                  }}
                >

                  {/* Fake Image Dummy (keeps currentPage = 0 centered like Figma 17:959) */}
                  <div
                    aria-hidden="true"
                    className="
                      relative shrink-0
                      w-[min(960px,100%)] aspect-video
                      rounded-card
                      pointer-events-none
                    "
                  />

                  {project.image_file_name.map((fileName, index) => (
                    <div
                      key={`${project.id}-${fileName}-${index}`}
                      className="
                        relative shrink-0 overflow-hidden
                        w-[min(960px,100%)] aspect-video
                        bg-piano-black
                        rounded-card
                      "
                    >
                      <Image
                        src={resolveProjectImage(project.id, fileName)}
                        alt={`${project.name} preview ${index + 1}`}
                        fill
                        sizes="960px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={handlePrevPage}
                      disabled={isFirstPage}
                      className="
                        absolute top-1/2 left-4 z-10
                        flex items-center justify-center
                        size-16
                        bg-bg-secondary text-text-primary
                        text-[32px] leading-none
                        rounded-circle
                        shadow-[0px_4px_12px_0px_#00000066]
                        -translate-y-1/2
                        duration-150 ease-out transition-all
                        cursor-pointer select-none
                        hover:bg-primary-800 hover:scale-105
                        active:scale-95
                        opacity-75
                        disabled:opacity-30 disabled:cursor-not-allowed
                        disabled:hover:bg-bg-secondary disabled:hover:scale-100
                      "
                    >
                      <i aria-hidden="true" className="bi bi-arrow-left" />
                    </button>

                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={handleNextPage}
                      disabled={isLastPage}
                      className="
                        absolute top-1/2 right-4 z-10
                        flex items-center justify-center
                        size-16
                        bg-bg-secondary text-text-primary
                        text-[32px] leading-none
                        rounded-circle
                        shadow-[0px_4px_12px_0px_#00000066]
                        -translate-y-1/2
                        duration-150 ease-out transition-all
                        cursor-pointer select-none
                        hover:bg-primary-800 hover:scale-105
                        active:scale-95
                        opacity-75
                        disabled:opacity-30 disabled:cursor-not-allowed
                        disabled:hover:bg-bg-secondary disabled:hover:scale-100
                      "
                    >
                      <i aria-hidden="true" className="bi bi-arrow-right" />
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Sticky Action Bar (Watch Demo & GitHub) */}
            {(projectDetails.demo_link || project.github_link) && (
              <div
                className="
                  md:sticky 
                  top-0 z-10
                  flex items-center 
                  justify-center
                  md:justify-end
                  w-full px-4 pt-4 pb-16
                  bg-gradient-to-b from-bg-secondary from-60% to-bg-secondary/0
                  pointer-events-none
                "
              >
                <div
                  className="
                    flex flex-col items-center
                    gap-4
                    pointer-events-auto
                    sm:flex-row md:items-end sm:gap-8
                  "
                >
                  {projectDetails.demo_link && (
                    <BtnPrimary
                      label={projectDetails.demo_btn_label ?? "Watch Demo"}
                      href={projectDetails.demo_link}
                    />
                  )}
                  {project.github_link && (
                    <BtnSecondary label="GitHub" href={project.github_link} />
                  )}
                </div>
              </div>
            )}

            {/* 3 Markdown Detail Sections */}
            {detailSections.map((section) => (
              <section
                key={section.id}
                className="
                  flex flex-col items-start
                  w-full gap-2.5
                "
              >
                <h3
                  className="
                    w-fit
                    bg-gradient-to-r from-primary-500 to-primary-900 bg-clip-text
                    text-h1-sm
                    sm:text-h1 text-transparent
                  "
                >
                  {section.title}
                </h3>

                <div
                  className="
                    prose prose-invert max-w-none
                    w-full
                    text-paragraph text-text-secondary
                    prose-headings:font-serif prose-headings:text-text-primary
                    prose-strong:text-text-primary
                    prose-code:text-primary-300
                    prose-a:text-primary-400
                  "
                >
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {section.content}
                  </ReactMarkdown>
                </div>

                <div className="w-full h-1 bg-text-secondary-black rounded-circle"></div>
              </section>
            ))}
          </div>
        </div>

        {/* Bottom Scroll Fade Overlay */}
        <div
          aria-hidden="true"
          className="
            absolute inset-x-0 bottom-0 z-20
            h-[100px]
            bg-gradient-to-t from-bg-secondary from-40% to-bg-secondary/0
            pointer-events-none
          "
        />

        {/* Inner Glass Rim Highlight */}
        <div
          aria-hidden="true"
          className="
            absolute inset-0 z-30
            rounded-[inherit]
            shadow-[inset_4px_8px_7.7px_0px_#ffffff54]
            pointer-events-none
          "
        />
      </div>
    </div>
  );
}
