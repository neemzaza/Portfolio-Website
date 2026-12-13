"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { groupProjectsByCatalog } from "../../lib/catalog";
import type { IProject } from "../../types/portfolio";
import ScrollReveal from "../animation/ScrollReveal";
import ProjectCard from "../cards/ProjectCard";
import ProjectPopup from "../popup/ProjectPopup";

const PROJECT_QUERY_KEY = "project";

function buildProjectUrl(projectId: string | null): string {
  const url = new URL(window.location.href);
  if (projectId) {
    url.searchParams.set(PROJECT_QUERY_KEY, projectId);
  } else {
    url.searchParams.delete(PROJECT_QUERY_KEY);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}

export interface ProjectsProps {
  projects: IProject[];
  className?: string;
}

export default function Projects({
  projects,
  className = "",
}: ProjectsProps) {
  // active project in that moment.
  const [selectedProject, setSelectedProject] = useState<IProject | null>(null);
  // keeps ProjectPopup mounted until the closing animation finishes
  const [renderedProject, setRenderedProject] = useState<IProject | null>(null);
  // toggles open/close Tailwind classes on the popup wrapper
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const handleOpenProject = useCallback((project: IProject) => {
    setSelectedProject(project);

    const currentSlug = new URLSearchParams(window.location.search).get(
      PROJECT_QUERY_KEY,
    );
    if (currentSlug !== project.id) {
      window.history.pushState(
        { projectId: project.id },
        "",
        buildProjectUrl(project.id),
      );
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);

    const currentSlug = new URLSearchParams(window.location.search).get(
      PROJECT_QUERY_KEY,
    );
    if (currentSlug !== null) {
      window.history.replaceState(null, "", buildProjectUrl(null));
    }
  }, []);

  // Sync popup state with `?project=<slug>` on initial load and browser Back/Forward
  useEffect(() => {
    const syncFromUrl = () => {
      const slug = new URLSearchParams(window.location.search).get(
        PROJECT_QUERY_KEY,
      );
      const matched = slug
        ? (projects.find((item) => item.id === slug) ?? null)
        : null;
      setSelectedProject(matched);
    };

    const frameId = requestAnimationFrame(syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("popstate", syncFromUrl);
    };
  }, [projects]);

  useEffect(() => {
    let outerFrameId = 0;
    let innerFrameId = 0;
    let closeTimerId = 0;

    if (selectedProject) {
      // ref: https://developer.mozilla.org/en-US/docs/Web/API/DedicatedWorkerGlobalScope/requestAnimationFrame
      // in nutshell: execute callback before next frame come.
      outerFrameId = requestAnimationFrame(() => {
        setRenderedProject(selectedProject);
        // Wait one painted frame at opacity-0 before fading in
        innerFrameId = requestAnimationFrame(() => {
          setIsPopupVisible(true);
        });
      });
    } else {
      outerFrameId = requestAnimationFrame(() => {
        setIsPopupVisible(false);
      });
      closeTimerId = window.setTimeout(() => {
        setRenderedProject(null);
      }, 200);
    }

    return () => {
      cancelAnimationFrame(outerFrameId);
      cancelAnimationFrame(innerFrameId);
      window.clearTimeout(closeTimerId);
    };
  }, [selectedProject]);

  const catalogGroups = useMemo(
    () => groupProjectsByCatalog(projects),
    [projects],
  );

  return (
    <section
      id="projects"
      className={`
        flex flex-col items-center
        w-full gap-4 px-4
        sm:px-16 md:px-32 xl:px-0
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
          III. Projects
        </h2>
      </ScrollReveal>

      {/* Catalog Sections Container (1184px inner width = 128px margins at 1440px) */}
      <div
        className="
          flex flex-col items-start
          w-full max-w-[1184px] mx-auto
          gap-16
        "
      >
        {catalogGroups.map((group) => (
          <div
            key={group.slug}
            id={group.slug}
            className="
              flex flex-col items-start
              w-full gap-8
              scroll-mt-32
            "
          >
            <ScrollReveal>
              <h3
                className="
                  text-white
                  text-h1
                "
              >
                {group.catalog}
              </h3>
            </ScrollReveal>

            {group.projects.map((project) => (
              <ScrollReveal key={project.id} className="w-full">
                <ProjectCard
                  project={project}
                  onSeeMore={handleOpenProject}
                />
              </ScrollReveal>
            ))}
          </div>
        ))}
      </div>

      {/* Single Top-Level Project Detail Popup */}

      {/* if renderedProject is null, ProjectPopup won't show */}
      {renderedProject && (
        <div
          className={`
            fixed inset-0 z-50
            duration-200 ease-out transition-opacity
            motion-reduce:transition-none
            ${isPopupVisible ? "opacity-100" : "opacity-0 pointer-events-none"}
          `.trim()}
        >
          <ProjectPopup
            key={renderedProject.id}
            project={renderedProject}
            details={renderedProject.details}
            isOpen={true}
            onClose={handleCloseProject}
          />
        </div>
      )}
      
    </section>
  );
}
