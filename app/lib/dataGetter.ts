import { readFile } from "node:fs/promises";
import path from "node:path";
import type {
  IContact,
  IPortfolioArray,
  IPortfolioJsonArray,
  IProject,
  IProjectDetails,
  IProjectDetailsJson,
  IProjectJson,
  ITechstackArray,
  ITechstackGroup,
} from "../types/portfolio";

export type {
  IContact,
  IPortfolioArray,
  IPortfolioJsonArray,
  IProject,
  IProjectDetails,
  IProjectDetailsJson,
  IProjectJson,
  ITechstackArray,
  ITechstackGroup,
};

// current JSON metadata directory ("public/data/")
const DATA_DIR = path.join(process.cwd(), "public", "data");
// project Markdown content directory ("content/projects/<id>/")
const PROJECTS_CONTENT_DIR = path.join(process.cwd(), "content", "projects");

async function readPublicJson<T>(fileName: string): Promise<T> {
  const filePath = path.join(DATA_DIR, fileName);
  const raw = await readFile(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

// read markdown into string.
async function readProjectMarkdown(
  projectId: string,
  fileName: string,
): Promise<string> {
  const filePath = path.join(PROJECTS_CONTENT_DIR, projectId, fileName);
  try {

    const raw = await readFile(filePath, "utf-8");
    return raw.trim();

  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return "";
    }
    throw error;
  }
}

export async function fetchTechstackData(): Promise<ITechstackArray> {
  return readPublicJson<ITechstackArray>("techstack.json");
}

export async function fetchPortfolioData(): Promise<IPortfolioArray> {
  const rawPortfolio: IPortfolioJsonArray = await readPublicJson<IPortfolioJsonArray>("portfolio.json");

  const allData: IProject[] = await Promise.all(
    // put IPortfolioJsonArray decrypt and return IProject[]
    rawPortfolio.allData.map(async (project): Promise<IProject> => {
      // read markdown data into string until complete.
      const [overview, role, learned] = await Promise.all([
        readProjectMarkdown(project.id, "overview.md"),
        readProjectMarkdown(project.id, "role.md"),
        readProjectMarkdown(project.id, "learned.md"),
      ]);

      // get anything from previous and put new detail on there. (IProject interface export)
      return {
        ...project,
        details: {
          ...project.details,
          overview,
          role,
          learned,
        },
      };
    }),
  );

  // (IPortfolio interface export)
  return { allData };
}

export async function fetchContactData(): Promise<IContact[]> {
  return readPublicJson<IContact[]>("contact.json");
}
