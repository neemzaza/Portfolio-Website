export interface ITechstackGroup {
  catalog: string;
  members: string[];
}

export interface ITechstackArray {
  allData: ITechstackGroup[];
}

// (Markdown sections live in content/projects/<id>/{overview,role,learned}.md)
export interface IProjectDetailsJson {
  demo_link?: string;
  demo_btn_label?: string;
}

// Raw JSON shape stored in public/data/portfolio.json
export interface IProjectJson {
  id: string;
  catalog: string;
  name: string;
  year: number;
  short_description: string;
  tech_stack: string[];
  github_link?: string;
  image_file_name: string[];
  details?: IProjectDetailsJson;
}

// Get it into array of project called "Portfolio"
export interface IPortfolioJsonArray {
  allData: IProjectJson[];
}

// Hydrated runtime shape returned by fetchPortfolioData() / getPortfolio()
// complete json data that added "markdown content"
export interface IProjectDetails extends IProjectDetailsJson {
  overview: string; // Markdown (content/projects/<id>/overview.md)
  role: string; // Markdown (content/projects/<id>/role.md)
  learned: string; // Markdown (content/projects/<id>/learned.md)
}

// extends IProjectJson "EXCEPT" details section.
// make up IProjectJson and put details on there and called "IProject"
export interface IProject extends Omit<IProjectJson, "details"> {
  details: IProjectDetails;
}

export interface IPortfolioArray {
  allData: IProject[];
}

export interface IContact {
  bootstrap_icon_name: string;
  tooltip_name: string;
  link: string;
}
