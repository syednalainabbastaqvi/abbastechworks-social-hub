/**
 * All website content lives in this one file.
 * Edit the text, lists and links here — the pages update automatically.
 */
import profileAsset from "@/assets/profile.jpg.asset.json";

export const profile = {
  brand: "AbbasTechWorks",
  name: "Syed Nalain Abbas Taqvi",
  title: "Web Developer | AI Automation | PCB Designer",
  roles: ["Web Developer", "AI Automation", "PCB Designer"],
  subtitle: "Computer Engineering Student at UET Taxila",
  intro:
    "I design and build clean, fast websites, set up AI-powered automations that remove repetitive work, and turn circuit ideas into well-laid-out PCBs — bringing software and hardware together under one roof.",
  photo: profileAsset.url,
  location: "Taxila, Pakistan",
};

export const WHATSAPP_URL =
  "https://wa.me/923198276212?text=Hello%21%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.";

export const contact = {
  email: "nalainsha512@gmail.com",
  phoneDisplay: "0319 8276212",
  phoneHref: "tel:+923198276212",
  whatsappDisplay: "+92 319 8276212",
  whatsappUrl: WHATSAPP_URL,
  githubUsername: "syednalainabbastaqvi",
  githubUrl: "https://github.com/syednalainabbastaqvi",
};

/** Social profiles shown in the contact section and the footer. */
export const socials = [
  { name: "GitHub", url: "https://github.com/syednalainabbastaqvi" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/syednalainabbastaqvi" },
  { name: "Instagram", url: "https://www.instagram.com/syednalainabbastaqvi" },
  { name: "Facebook", url: "https://www.facebook.com/syednalainabbastaqvi" },
  { name: "X", url: "https://x.com/syednalainabbastaqvi" },
] as const;

export const about = {
  paragraphs: [
    "I'm Syed Nalain Abbas Taqvi, a Computer Engineering student at UET Taxila and the person behind AbbasTechWorks. I enjoy working where code meets circuitry — from the interface a visitor sees in the browser down to the copper traces on a board.",
    "On the web side, I build responsive, well-structured websites with HTML, CSS and JavaScript, with a focus on clarity, speed and a polished feel on every screen size.",
    "I'm also deeply interested in AI automation: connecting tools, chatbots and workflows with n8n so that routine tasks run on their own and people get their time back.",
    "My engineering background keeps me close to electronics. I design schematics and PCB layouts, and write low-level code in C++, Python and AVR Assembly to bring hardware to life.",
  ],
  highlights: [
    { label: "Focus", value: "Web · AI · Hardware" },
    { label: "Studying", value: "BSc Computer Engineering" },
    { label: "Based in", value: "Taxila, Pakistan" },
    { label: "Status", value: "Open to freelance work" },
  ],
};

export type SkillGroup = "Web" | "Automation" | "Electronics" | "Programming";

export const skills: { name: string; group: SkillGroup; note: string }[] = [
  { name: "HTML", group: "Web", note: "Semantic, accessible page structure" },
  { name: "CSS", group: "Web", note: "Responsive layouts and animation" },
  { name: "JavaScript", group: "Web", note: "Interactive, dynamic interfaces" },
  { name: "AI Automation", group: "Automation", note: "AI-assisted tasks and assistants" },
  { name: "n8n", group: "Automation", note: "Multi-step workflow building" },
  { name: "PCB Designing", group: "Electronics", note: "Board layout and routing" },
  { name: "Schematic Designing", group: "Electronics", note: "Clear, readable circuit diagrams" },
  { name: "C++", group: "Programming", note: "Structured and embedded programming" },
  { name: "Python", group: "Programming", note: "Scripting and automation logic" },
  { name: "AVR Assembly", group: "Programming", note: "Low-level microcontroller code" },
];

export const services: { title: string; description: string; points: string[] }[] = [
  {
    title: "Website Development",
    description: "Modern, responsive websites that load fast and look sharp on every device.",
    points: ["Mobile-first layouts", "Clean, maintainable code", "SEO-friendly structure"],
  },
  {
    title: "Portfolio Website Development",
    description: "Personal sites that present your work, skills and story with confidence.",
    points: ["Tailored visual identity", "Project showcases", "Easy-to-update content"],
  },
  {
    title: "AI Automation",
    description: "Put AI to work on repetitive tasks so you can focus on what matters.",
    points: ["Task analysis", "AI-powered steps", "Reliable hand-offs"],
  },
  {
    title: "AI Chatbot Development",
    description: "Helpful chat assistants that answer questions and guide your visitors.",
    points: ["Custom knowledge", "Natural conversation", "Website integration"],
  },
  {
    title: "Workflow Automation",
    description: "Connect your apps with n8n so information moves without manual effort.",
    points: ["App-to-app connections", "Triggers and schedules", "Notifications and reports"],
  },
  {
    title: "PCB Designing",
    description: "Thoughtful board layouts prepared with manufacturing in mind.",
    points: ["Component placement", "Clean routing", "Production-ready files"],
  },
  {
    title: "Circuit Designing",
    description: "From idea to a clear, well-documented schematic.",
    points: ["Schematic capture", "Component selection", "Readable documentation"],
  },
];

export const education = {
  institution: "University of Engineering and Technology (UET), Taxila",
  degree: "Bachelor of Science in Computer Engineering",
  status: "Currently Studying",
};

/**
 * Project-based experience. `kind` is shown on each card so visitors can tell
 * learning experience apart from professional (client) work.
 * Change kind to "Professional" for paid client work when you add it.
 */
export const experience: {
  area: string;
  kind: "Learning & Practice" | "Professional";
  summary: string;
  activities: string[];
}[] = [
  {
    area: "Web Development",
    kind: "Learning & Practice",
    summary: "Self-directed, project-based work building websites from the ground up.",
    activities: [
      "Building responsive pages with HTML, CSS and JavaScript",
      "Designing and developing personal and portfolio-style websites",
      "Practising clean structure, performance and SEO fundamentals",
    ],
  },
  {
    area: "AI Automation",
    kind: "Learning & Practice",
    summary: "Hands-on exploration of AI tools and automated workflows.",
    activities: [
      "Creating multi-step workflows in n8n",
      "Experimenting with AI chatbots and assistants",
      "Connecting apps and services to remove manual steps",
    ],
  },
  {
    area: "PCB Designing",
    kind: "Learning & Practice",
    summary: "Academic and personal electronics work alongside my engineering degree.",
    activities: [
      "Drawing schematics and laying out circuit boards",
      "Programming microcontrollers in C++ and AVR Assembly",
      "Applying computer engineering coursework to practical designs",
    ],
  },
];

/**
 * PROJECTS — add, remove or edit entries here.
 *  - image:   optional picture URL (leave out to show a branded placeholder)
 *  - liveUrl / githubUrl: leave out and the button shows as "coming soon"
 *  - status:  "Live" | "In progress" | "Coming soon"
 */
export type Project = {
  title: string;
  description: string;
  technologies: string[];
  category: "Web" | "AI Automation" | "PCB";
  status: "Live" | "In progress" | "Coming soon";
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    title: "AbbasTechWorks Portfolio",
    description:
      "This website — a personal brand and portfolio site presenting my services, skills and work.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    category: "Web",
    status: "Live",
    githubUrl: "https://github.com/syednalainabbastaqvi",
  },
  {
    title: "AI Automation Project",
    description: "A workflow automation case study will be published here soon.",
    technologies: ["n8n", "AI"],
    category: "AI Automation",
    status: "Coming soon",
  },
  {
    title: "PCB Design Project",
    description: "A schematic and board-layout showcase will be published here soon.",
    technologies: ["Schematic", "PCB Layout"],
    category: "PCB",
    status: "Coming soon",
  },
];
