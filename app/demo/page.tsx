import { notFound } from "next/navigation";
import BtnPrimary from "../components/button/BtnPrimary";
import BtnSecondary from "../components/button/BtnSecondary";
import NavLink from "../components/navbar/NavLink";
import Projects from "../components/page/Projects";
import PianoNavigation from "../components/piano/PianoNavigation";
import TagCompo from "../components/tags/TagCompo";
import TagGroup from "../components/tags/TagGroup";
import { getPortfolio, getTechstack } from "../lib/portfolio";

export default async function DemoPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  const [techstack, portfolio] = await Promise.all([
    getTechstack(),
    getPortfolio(),
  ]);
  const firstGroupTags = techstack.allData[0]?.members ?? [];

  return (
    <main
      className="
        flex flex-col items-start
        gap-4 p-4
      "
    >
      <TagCompo label="SwiftUI" />
      <TagGroup tags={firstGroupTags} />
      <NavLink label="Contact Me" href="#contact" />
      <div
        className="
          flex items-center
          gap-4
        "
      >
        <BtnPrimary label="See more" />
        <BtnSecondary label="GitHub" />
      </div>
      <PianoNavigation />
      <Projects projects={portfolio.allData} />
    </main>
  );
}
