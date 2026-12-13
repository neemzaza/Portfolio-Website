"use client";

import Link from "next/link";
import type { MouseEvent } from "react";

export interface PianoWhiteKeyCompoProps {
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const WOOD_GRAIN_CELLS = [
  "col-start-1 row-start-1",
  "col-start-3 row-start-2",
  "col-start-2 row-start-3",
  "col-start-1 row-start-4",
  "col-start-2 row-start-5",
  "col-start-3 row-start-5",
  "col-start-1 row-start-6",
  "col-start-2 col-span-2 row-start-7",
];

export default function PianoWhiteKeyCompo({
  label,
  href,
  onClick,
  className = "",
}: PianoWhiteKeyCompoProps) {
  const outerClass = `
    group relative isolate flex flex-col
    items-start overflow-y-hidden scrollbar-none
    w-full h-[151px]
    text-left
    cursor-pointer select-none
    ${className}
  `.trim();

  const content = (
    <>
      {/* White Key Surface */}
      <span
        className="
          relative z-20 flex items-center
          w-full h-[103px] p-4 shrink-0
          bg-piano-white text-piano-black
          text-piano-menu whitespace-nowrap
          rounded-l-piano
          drop-shadow-[-14px_6px_6px_#00000040]
          shadow-[inset_8px_-13px_3.1px_0px_#0000004a]
          duration-100 ease-in transition-all
          group-hover:translate-y-1
          group-active:translate-y-2 group-active:-rotate-2
        "
      >
        {label}
      </span>

      {/* Wooden Keybed Underbody */}
      <span
        aria-hidden="true"
        className="
          relative z-10 flex flex-1 flex-col
          w-full min-h-0 pl-2
          pointer-events-none
        "
      >
        <span
          className="
            relative
            grid flex-1 grid-cols-3 grid-rows-7
            gap-x-[77px] gap-y-1
            w-full min-h-0 overflow-hidden
            bg-piano-white-wood
            top-0
            transition-all
            group-active:-rotate-2
          "
        >
          {/* Wood grain texture follow up by Figma Design. */}
          {WOOD_GRAIN_CELLS.map((placement, index) => (
            <span
              key={index}
              className={`
                ${placement}
                bg-[#2222221f]
              `.trim()}
            />
          ))}
        </span>
      </span>
    </>
  );

  if (href) {
    const isExternal = /^https?:\/\//.test(href);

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
      // Run optional onClick callback if provided
      onClick?.();

      // Only intercept in-page hash links (e.g. "#mobile-app-project")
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

    // with external/internal link
    return (
      <Link href={href} onClick={handleAnchorClick} className={outerClass}>
        {content}
      </Link>
    );
  }

  // if piano white key only perform onClick function.
  return (
    <button type="button" onClick={onClick} className={outerClass}>
      {content}
    </button>
  );
}
