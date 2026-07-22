import citecode from "../src/assets/imgs/citecode.png";
import wordy from "../src/assets/imgs/wordy.png";
import doc from "../src/assets/imgs/doc.png";

export type Skill = { name: string; desc: string };
export type Project = {
  title: string;
  client: string;
  summary: string;
  outcome: string;
  tools: string[];
  image: string;
  links?: { label: string; href: string }[];
};
export type Service = { title: string; desc: string };
export type Experience = {
  role: string;
  company: string;
  period: string;
  desc: string;
};

export const SKILLS: Skill[] = [
  {
    name: "N8n",
    desc: "Multi-step automation workflows connecting your entire stack.",
  },
  {
    name: "Make.com",
    desc: "Visual automation builder for complex real estate processes.",
  },
  {
    name: "Tape CRM",
    desc: "Pipeline setup, custom fields, and automation rules.",
  },
  {
    name: "Zoho",
    desc: "CRM configuration tailored for real estate sales teams.",
  },
  { name: "Vapi", desc: "AI-powered voice automation and call handling." },
  { name: "Twilio", desc: "Programmatic SMS and voice outreach campaigns." },
  {
    name: "WhatsApp",
    desc: "WhatsApp Business API connected to CRMs and automations.",
  },
  {
    name: "DocuSign",
    desc: "Automated document generation and signature workflows.",
  },
  {
    name: "JavaScript",
    desc: "Custom logic and API calls that fill the gaps no-code tools leave.",
  },
  {
    name: "Email Campaigns",
    desc: "Automated drip sequences tied to CRM pipeline events.",
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Lead-to-Contract Automation",
    client: "Real Estate Developer · Manila",
    summary:
      "Built an end-to-end N8n workflow that captures leads from a web form, scores them, routes to the right agent in Tape CRM, triggers a WhatsApp + SMS follow-up sequence, and auto-generates a DocuSign reservation agreement once a unit is selected.",
    outcome: "Cut manual admin from ~4 hrs/day to under 20 min.",
    tools: ["N8n", "Tape CRM", "WhatsApp", "Twilio", "DocuSign"],
    image: "",
  },
  {
    title: "AI Voice Follow-up System",
    client: "Property Sales Team · Cebu",
    summary:
      "Deployed a Vapi AI voice agent that automatically calls cold leads 30 minutes after inquiry, qualifies them with a script, and pushes the result back into Zoho CRM — updating the pipeline stage and triggering the next step automatically.",
    outcome: "3× more leads reached within the first hour of inquiry.",
    tools: ["Vapi", "Zoho CRM", "Make.com", "Twilio"],
    image: "",
  },
  {
    title: "CRM Pipeline Rebuild",
    client: "Brokerage · Davao",
    summary:
      "Rebuilt a disorganized spreadsheet-based process into a fully structured Tape CRM setup — custom pipeline stages, automated task assignment, email drip sequences on stage change, and a reporting dashboard for the sales manager.",
    outcome: "Team of 8 agents fully onboarded in one week.",
    tools: ["Tape CRM", "N8n", "Email Campaigns", "JavaScript"],
    image: "",
  },
  {
    title: "Sample Project",
    client: "Demo App",
    summary:
      "A placeholder project used to preview how the showcase card looks with an image, tags, and links.",
    outcome:
      "Renders correctly in both the text grid and the image showcase section.",
    tools: ["React", "TypeScript", "Tailwind"],
    image: citecode,
    links: [
      {
        label: "View Github",
        href: "https://github.com/example/sample-project",
      },
      { label: "View Site", href: "https://example.com" },
    ],
  },
  {
    title: "Sample Project",
    client: "Demo App",
    summary:
      "A placeholder project used to preview how the showcase card looks with an image, tags, and links.",
    outcome:
      "Renders correctly in both the text grid and the image showcase section.",
    tools: ["React", "TypeScript", "Tailwind"],
    image: wordy,
    links: [
      {
        label: "View Github",
        href: "https://github.com/example/sample-project",
      },
      { label: "View Site", href: "https://example.com" },
    ],
  },
  {
    title: "Sample Project",
    client: "Demo App",
    summary:
      "A placeholder project used to preview how the showcase card looks with an image, tags, and links.",
    outcome:
      "Renders correctly in both the text grid and the image showcase section.",
    tools: ["React", "TypeScript", "Tailwind"],
    image: doc,
    links: [
      {
        label: "View Github",
        href: "https://github.com/example/sample-project",
      },
      { label: "View Site", href: "https://example.com" },
    ],
  },
];

export const SERVICES: Service[] = [
  {
    title: "CRM Setup & Management",
    desc: "Full CRM configuration in Tape or Zoho — pipeline stages, contact fields, team permissions, and automation rules built around how your team actually sells.",
  },
  {
    title: "Workflow Automation",
    desc: "End-to-end automated flows using N8n or Make.com: lead routing, follow-up sequences, task creation, and notifications running automatically.",
  },
  {
    title: "Platform Integrations",
    desc: "Connecting your CRM, communication tools, and document systems so data moves between them without manual entry.",
  },
  {
    title: "Communication Automation",
    desc: "Automated WhatsApp, SMS, and voice follow-ups via Twilio and Vapi — triggered by pipeline events at every stage.",
  },
  {
    title: "Document Workflow",
    desc: "DocuSign integrations that auto-generate agreements from CRM data and route them for signature.",
  },
  {
    title: "AI Voice Agents",
    desc: "Vapi-powered voice bots that qualify leads, answer common questions, and push results back into your CRM — running 24/7 without an agent on the line.",
  },
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Automation & CRM Specialist",
    company: "Freelance / Independent",
    period: "2023 — Present",
    desc: "Designing and deploying lead-to-contract automations, AI voice follow-up systems, and CRM rebuilds for real estate teams across the Philippines.",
  },
  {
    role: "CRM Implementation Consultant",
    company: "Real Estate Developers & Brokerages",
    period: "2022 — 2023",
    desc: "Rebuilt spreadsheet-based processes into Tape and Zoho CRMs, onboarded sales teams, and set up reporting dashboards for sales managers.",
  },
  {
    role: "Workflow Automation Developer",
    company: "Various Clients",
    period: "2021 — 2022",
    desc: "Built N8n and Make.com workflows integrating CRMs, WhatsApp, Twilio, and DocuSign to eliminate manual admin work.",
  },
];

export const TAGS = [
  "System Integrations",
  "Real Estate Tech",
  "AI Voice Agents",
  "Document Automation",
  "Workflow Automation",
  "CRM Management",
];

export const CONTACT_LINKS = [
  {
    icon: "✉",
    label: "rainierlesondatoii@gmail.com",
    href: "mailto:rainierlesondatoii@gmail.com",
  },
  {
    icon: "💬",
    label: "WhatsApp: +63 981 791 4480",
    href: "https://wa.me/639817914480",
  },
  {
    icon: "🔗",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rainierlesondato/",
  },
];

export const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
];
