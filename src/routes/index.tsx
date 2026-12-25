import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { Education, Experience } from "@/components/site/Journey";
import { Projects } from "@/components/site/Projects";
import { Services } from "@/components/site/Services";
import { Skills } from "@/components/site/Skills";

const title = "AbbasTechWorks — Syed Nalain Abbas Taqvi | Web, AI Automation & PCB Design";
const description =
  "Portfolio of Syed Nalain Abbas Taqvi — web developer, AI automation builder and PCB designer. Computer Engineering student at UET Taxila.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Services />
      <Education />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}
