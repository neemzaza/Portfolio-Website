import { toCatalogSlug } from "../../lib/catalog";
import PianoBlackKeyCompo from "./PianoBlackKeyCompo";
import PianoWhiteKeyCompo from "./PianoWhiteKeyCompo";

export interface PianoNavItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface PianoNavigationProps {
  items?: [PianoNavItem, PianoNavItem, PianoNavItem];
  className?: string;
}

// Fixed labels per PM decision linking to catalog section anchors (#<catalog-slug>)
const DEFAULT_NAV_ITEMS: [PianoNavItem, PianoNavItem, PianoNavItem] = [
  {
    label: "Mobile App Project",
    href: `#${toCatalogSlug("Mobile App Project")}`,
  },
  {
    label: "Game Project",
    href: `#${toCatalogSlug("Game Project")}`,
  },
  {
    label: "Front End Project",
    href: `#${toCatalogSlug("Front End Project")}`,
  },
];

export default function PianoNavigation({
  items = DEFAULT_NAV_ITEMS,
  className = "",
}: PianoNavigationProps) {
  return (
    <nav
      aria-label="Project categories"
      className={`
        relative flex flex-col items-end justify-center
        w-[654px] shrink-0
        sm:w-full sm:max-w-[654px]
        xl:max-w-[751px]
        ${className}
      `.trim()}
    >
      {/* White Keys Stack */}
      <div
        className="
          relative flex flex-col items-start
          w-full
        "
      >
        {items.map((item, index) => (
          <PianoWhiteKeyCompo
            key={item.label}
            label={item.label}
            href={item.href}
            onClick={item.onClick}
            className={index < items.length - 1 ? "-mb-12" : ""}
          />
        ))}
      </div>

      {/* Black Keys Overlay */}
      <div
        className="
          absolute top-8 right-0 z-30
          flex flex-col items-end justify-center
          w-[368px] h-[217px] gap-4
        "
      >
        <PianoBlackKeyCompo className="flex-1 w-full min-h-0" />
        <PianoBlackKeyCompo className="flex-1 w-full min-h-0" />
      </div>
    </nav>
  );
}
