"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import NavLink from "./NavLink";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  links?: NavLinkItem[];
  className?: string;
}

const DEFAULT_NAV_LINKS: NavLinkItem[] = [
  { label: "Stack", href: "#tech-stack" },
  { label: "Projects", href: "#projects" },
  { label: "Contact Me", href: "#contact" },
];

export default function Navbar({
  links = DEFAULT_NAV_LINKS,
  className = "",
}: NavbarProps) {
  // Menu toggle state (for mobile using)
  const [isExpand, setIsExpand] = useState(false);

  useEffect(() => {
    if (!isExpand) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpand(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isExpand]);

  const handleClose = () => {
    setIsExpand(false);
  };

  return (
    <header
      className={`
        sticky top-0 z-40
        w-full px-4 py-8
        md:px-16
        pointer-events-none
        ${className}
      `.trim()}
    >
      <div
        className="
          relative
          w-full max-w-[1312px] mx-auto
        "
      >
        {/* Keeps <header> at collapsed height on mobile so expanded menu floats over page content */}
        {/* If don't had this, it will collapsed and navbar will overlapped with content. */}
        <div
          aria-hidden="true"
          className="
            flex items-center
            w-full px-8 py-4
            invisible pointer-events-none
            sm:hidden
          "
        >
          <span
            className="
              text-nav
            "
          >
            &nbsp;
          </span>
        </div>
        {/* This nav is only expanded and not affect with sticky element */}
        {/* because "absolute" that will pivot on sticky element but size is not. */}
        <nav
          aria-label="Primary navigation"
          className="
            absolute inset-x-0 top-0
            flex flex-col items-start
            w-full px-8 py-4
            bg-black/50 backdrop-blur-[8px]
            rounded-card
            pointer-events-auto
            sm:static sm:flex-row sm:items-center
            sm:justify-between sm:rounded-circle
          "
        >
          {/* Top Row (Brand + Mobile Menu Toggle) */}
          <div
            className="
              flex items-center justify-between
              w-full
              sm:w-auto
            "
          >
            <Link
              href="/"
              onClick={handleClose}
              className="
                text-primary-50
                text-nav whitespace-nowrap
              "
            >
              SARUT ARDNARONG
            </Link>

            <button
              type="button"
              aria-label={isExpand ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isExpand}
              onClick={() => setIsExpand((prev) => !prev)}
              className="
                inline-flex items-center justify-center
                h-[26px]
                text-text-primary
                cursor-pointer select-none
                duration-100 ease-out transition-opacity
                hover:opacity-80
                sm:hidden
              "
            >
              <i
                aria-hidden="true"
                className={`
                  transition-[rotate] 
                  ${
                  isExpand
                    ? "bi bi-x-lg rotate-90 text-[20px] leading-none"
                    : "bi bi-list text-[26px] leading-none"
                   }
                    `
                }
              />
            </button>
          </div>

          {/* Desktop & Tablet Inline NavLinks */}
          <div
            className="
              hidden items-center justify-center
              gap-4
              sm:flex
            "
          >
            {links.map((item) => (
              <NavLink key={item.label} label={item.label} href={item.href} />
            ))}
          </div>

          {/* Mobile Expanded Dropdown Menu (Figma 2094:1422) */}
          <div
            aria-hidden={!isExpand}
            inert={!isExpand}
            className={`
              grid w-full
              duration-200 ease-out transition-[grid-template-rows,opacity]
              motion-reduce:transition-none
              sm:hidden
              ${
                isExpand
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0 pointer-events-none"
              }
            `.trim()}
            // Animate Info: isExpand=true that make grid-row available for each 1fr that will be vertical list
            // but if isExpand=false that will make grid-row = 0fr (not had space for grid-row = no area)
          >
            <div className="overflow-hidden">
              <div
                className="
                  flex flex-col items-center
                  w-full gap-8 pt-8 pb-2
                "
              >
                {links.map((item) => (
                  <NavLink
                    key={item.label}
                    label={item.label}
                    href={item.href}
                    onClick={handleClose}
                  />
                ))}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
