import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Contact";
import { PageHeader } from "@/components/site/Section";

const title = "Contact — Hire Syed Nalain Abbas Taqvi | AbbasTechWorks";
const description = "Get in touch with AbbasTechWorks by WhatsApp, email or phone to discuss your website, automation or PCB project.";

export const Route = createFileRoute("/contact")({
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
        eyebrow="Contact"
        title="Let us talk about"
        accent="your project."
        description="Reach me on WhatsApp, by email or by phone — whichever suits you best."
      />
      <Contact />
    </>
  );
}
