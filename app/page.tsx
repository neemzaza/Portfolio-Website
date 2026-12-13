import ScrollReveal from "./components/animation/ScrollReveal";
import Jumbotron from "./components/page/Jumbotron";
import Projects from "./components/page/Projects";
import TechStackSection from "./components/page/TechStackSection";
import { getPortfolio, getTechstack } from "./lib/portfolio";

export default async function HomePage() {
  const [techstack, portfolio] = await Promise.all([
    getTechstack(),
    getPortfolio(),
  ]);

  return (
    <main
      className="
        flex flex-1 flex-col items-center
        w-full gap-32 pb-16
      "
    >
      <ScrollReveal className="w-full">
        <Jumbotron />
      </ScrollReveal>
      <TechStackSection groups={techstack.allData} />
      <Projects projects={portfolio.allData} />
    </main>
  );
}
