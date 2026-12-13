import Image from "next/image";
import type { IContact } from "../../types/portfolio";

export type { IContact };

export interface FooterProps {
  contacts?: IContact[];
  className?: string;
}

// follow by 5-line music notation staff
const STAFF_LINES = [0, 1, 2, 3, 4];

export default function Footer({
  contacts = [],
  className = "",
}: FooterProps) {
  return (
    <footer
      id="contact"
      className={`
        relative flex flex-col items-center
        w-full mt-auto overflow-x-clip
        ${className}
      `.trim()}
    >
      <div
        className="
          relative w-full h-[256px]
        "
      >
        {/* Decorative Musical Staff Layer */}
        <div
          aria-hidden="true"
          className="
            absolute inset-x-0 top-0
            h-[194px] opacity-[0.13]
            pointer-events-none
          "
        >
          {/* Five Full-Width Staff Lines */}
          <div
            className="
              absolute inset-x-0 top-[51px]
              flex flex-col gap-8
            "
          >
            {STAFF_LINES.map((line) => (
              <span
                key={line}
                className="
                  block w-full h-[3px]
                  bg-white
                "
              />
            ))}
          </div>

          {/* G-Clef, Final Double Barline, and Fine (MobileNew -29px/-1px; sm+: 32px; md+: 128px) */}
          <div
            className="
              relative w-full max-w-[1440px]
              h-full mx-auto
            "
          >
            <Image
              src="/images/footer/g-clef.svg"
              alt=""
              width={82}
              height={220}
              className="
                absolute top-[23px] left-[-29px]
                sm:left-8 md:left-32
              "
            />

            {/* Final Double Barline */}
            <div
              className="
                absolute top-[54px] -right-px
                flex items-center justify-between
                w-6
                sm:right-8 md:right-[104px]
              "
            >
              <span
                className="
                  block w-[3px] h-[140px]
                  bg-white
                "
              />
              <span
                className="
                  block w-[9px] h-[140px]
                  bg-white
                "
              />
            </div>

            <p
              className="
                absolute top-[203px] right-[3px]
                font-serif font-light italic
                text-[24px] leading-normal whitespace-nowrap
                text-white
                sm:right-11 sm:translate-x-1/2
                md:right-[116px]
              "
            >
              Fine
            </p>
          </div>
        </div>

        {/* Centered Copyright & Icon Link Hub (aligned to 1st and 3rd staff spaces) */}
        <div
          className="
            relative z-10 flex flex-col items-center
            gap-[3px]
            pt-[54px]
          "
        >
          <p
            className="
              font-mono font-thin text-[24px]
              leading-[32px] whitespace-nowrap
              text-text-primary
            "
          >
            © 2026 Sarut Ardnarong
          </p>

            {/* Dummy Gap */}
          <div className="w-full h-[32px]"></div>

          <p
            className="
              font-mono font-thin text-[24px]
              leading-[32px] whitespace-nowrap
              text-text-primary
            "
          >
            Contact Me
          </p>
            
          <nav
            aria-label="Contact links"
            className="
              flex items-center justify-center
              h-8 gap-4
            "
          >
            {contacts.map((item) => {
              const isExternal =
                item.link.startsWith("http://") ||
                item.link.startsWith("https://");

              return (
                <a
                  key={`${item.bootstrap_icon_name}-${item.link}`}
                  href={item.link}
                  aria-label={item.tooltip_name}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="
                    group relative inline-flex
                    items-center justify-center
                    text-white
                    text-[32px] leading-none
                    duration-100 ease-in transition-all
                    hover:opacity-85
                  "
                >
                  <i
                    aria-hidden="true"
                    className={`bi ${item.bootstrap_icon_name}`}
                  />
                  
                  {/* Tooltip */}
                  <span
                    role="tooltip"
                    className="
                      absolute top-full left-1/2 mt-2
                      -translate-x-1/2
                      px-2.5 py-1
                      bg-bg-secondary text-text-primary
                      text-label whitespace-nowrap
                      rounded-navlink border border-tag-border
                      opacity-0 pointer-events-none
                      duration-100 ease-out transition-opacity
                      group-hover:opacity-100
                      group-focus-visible:opacity-100
                    "
                  >
                    {item.tooltip_name}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </footer>
  );
}
