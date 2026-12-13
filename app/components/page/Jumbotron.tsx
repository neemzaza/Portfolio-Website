import PianoNavigation, { type PianoNavItem } from "../piano/PianoNavigation";

// fixed on 3 piano key for 3 catalog dev.
export interface JumbotronProps {
  navItems?: [PianoNavItem, PianoNavItem, PianoNavItem];
  className?: string;
}

export default function Jumbotron({
  navItems,
  className = "",
}: JumbotronProps) {
  return (
    <section
      id="prelude"
      className={`
        flex flex-col items-start
        w-full gap-8 px-4 overflow-x-clip
        scroll-mt-28
        sm:items-center sm:px-16 sm:overflow-x-visible
        xl:px-0
        ${className}
      `.trim()}
    >
      <p
        className="
          w-full text-center
          text-section-title whitespace-nowrap
          text-text-secondary
        "
      >
        I. Prelude
      </p>

      {/* Title Block */}
      <div
        className="
          flex flex-col items-start justify-center
          w-full gap-2.5
          sm:w-auto
        "
      >
        <h1
          className="
            flex flex-col items-start justify-end
            whitespace-nowrap
            sm:flex-row sm:items-baseline sm:justify-center
            sm:gap-4
          "
        >
          <span
            className="
              text-title-2
              text-primary-50
              sm:text-text-secondary
            "
          >
            Hello, My name is
          </span>
          <span
            className="
              text-title-1
              text-primary-50
            "
          >
            Sarut Ardnarong.
          </span>
        </h1>

        <p
          className="
            text-label whitespace-nowrap
            text-text-secondary
          "
        >
          This is my portfolio.
        </p>
      </div>

      {/* Piano Navigation */}
      <PianoNavigation items={navItems} />

      <p
        className="
          w-full text-center
          text-label
          text-text-secondary-black
          sm:w-auto sm:whitespace-nowrap
        "
      >
        You can view my project by press piano key that you want to.
      </p>

      <p
        className="
          flex flex-col items-start justify-center
          w-full
          sm:max-w-[578px] sm:whitespace-nowrap
          xl:flex-row xl:items-baseline xl:gap-4
          xl:w-auto xl:max-w-none
        "
      >
        <span
          className="
            text-label
            text-text-secondary
          "
        >
          Me, Who loved to make
        </span>
        <span
          className="
            text-title-1
            text-text-primary
          "
        >
          Web/App/Game
        </span>
        <span
          className="
            text-label
            text-text-secondary
          "
        >
          with
        </span>
        <span
          className="
            text-title-1
            text-primary-50
          "
        >
          Music, Piano
        </span>
        <span
          className="
            text-label
            text-text-secondary
          "
        >
          idea.
        </span>
      </p>
    </section>
  );
}
