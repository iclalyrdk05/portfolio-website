import { site } from "~/content/site";
import type { Route } from "./+types/work";
import Home from "./home";

export const meta: Route.MetaFunction = () => [
  { title: `Work | ${site.name}` },
  { name: "description", content: site.description },
];

// Work shows the same screen as the home page: the short intro, then every project.
export default Home;
