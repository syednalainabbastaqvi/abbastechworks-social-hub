import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { Services } from "@/components/site/Services";
import { PageHeader } from "@/components/site/Section";

const title = "Services — Websites, AI Automation & PCB Design | AbbasTechWorks";
const description = "Website and portfolio development, AI automation, chatbots, workflow automation, PCB and circuit designing by AbbasTechWorks.";

export const Route = createFileRoute("/services")({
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
        eyebrow="Services"
        title="Software and hardware,"
        accent="one studio."
        description="Seven focused services across web development, AI automation and electronics design."
      />
      <Services />
      <Contact />
    </>
  );
}
