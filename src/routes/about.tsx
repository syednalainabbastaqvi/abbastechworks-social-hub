import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Education, Experience } from "@/components/site/Journey";
import { Skills } from "@/components/site/Skills";
import { PageHeader } from "@/components/site/Section";

const title = "About — Syed Nalain Abbas Taqvi | AbbasTechWorks";
const description = "Background, skills, education and project-based experience of Syed Nalain Abbas Taqvi, Computer Engineering student at UET Taxila.";

export const Route = createFileRoute("/about")({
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
        eyebrow="About"
        title="The person behind"
        accent="AbbasTechWorks."
        description="A Computer Engineering student who builds for the web, automates with AI and designs electronics."
      />
      <About />
      <Skills />
      <Education />
      <Experience />
    </>
  );
}
