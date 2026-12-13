"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

export interface NavLinkProps {
  label: string;
  href: string;
  onClick?: () => void;
  className?: string;
}

export default function NavLink({
  label,
  href,
  onClick,
  className = "",
}: NavLinkProps) {
  const outerClass = `
    group relative inline-flex flex-col
    items-center justify-center
    pb-px
    cursor-pointer select-none
    ${className}
  `.trim();

  const content = (
    <>
      {/* Glowing underline (Default) -> Full rounded pill fill (Hover) */}
      <span
        aria-hidden="true"
        className="
          absolute inset-x-0 bottom-0
          w-full h-px
          bg-text-primary
          rounded-navlink
          shadow-[0px_-4px_5px_0px_var(--color-text-primary)]
          duration-100 ease-out transition-all
          pointer-events-none
          group-hover:h-full
          group-hover:shadow-[0px_4px_12px_-4px_var(--color-text-primary),inset_0px_2px_2px_0px_#00000040]
        "
      />

      <span
        className="
          relative z-10
          text-text-primary
          text-nav whitespace-nowrap
          duration-100 ease-out transition-colors
          group-hover:text-text-primary-black
        "
      >
        {label}
      </span>
    </>
  );

  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={outerClass}
      >
        {content}
      </a>
    );
  }

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Run optional onClick callback if provided (e.g. close mobile navbar menu)
    onClick?.();

    // Only intercept in-page hash links (e.g. "#tech-stack", "#projects", "#contact")
    if (href.startsWith("#")) {
      // Strip leading "#" and look up the matching section element by id
      const target = document.getElementById(href.slice(1));
      if (target) {
        // Cancel default browser jump so repeated clicks on the same #id still scroll
        event.preventDefault();
        // Smooth-scroll target into view (respects scroll-mt-* offset)
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // Update URL hash without adding duplicate entries to browser history
        window.history.replaceState(null, "", href);
      }
    }
  };

  return (
    <Link href={href} onClick={handleAnchorClick} className={outerClass}>
      {content}
    </Link>
  );
}
