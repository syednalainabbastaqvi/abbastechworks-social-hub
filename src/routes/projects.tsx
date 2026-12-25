import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { Projects } from "@/components/site/Projects";
import { PageHeader } from "@/components/site/Section";

const title = "Projects — AbbasTechWorks";
const description = "Web, AI automation and PCB design projects by Syed Nalain Abbas Taqvi.";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I am"
        accent="building."
        description="Web, automation and electronics work — with live demos and source code where available."
      />
      <Projects />
      <Contact />
    </>
  );
}
