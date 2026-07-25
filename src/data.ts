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

export const TOOLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "React",
  "n8n",
  "Go High Level",
  "Zapier",
  "Tape App",
  "Zoho",
  "VAPI",
  "Twilio",
  "WhatsApp",
  "Make.com",
  "Square Payment",
];

export const AUTOMATION_SKILLS = [
  {
    title: "Workflow Automation",
    desc: "Design and maintain automation workflows for document processing — PDF generation, data population, document merging, and API integrations using n8n and Make.com.",
  },
  {
    title: "System Optimization",
    desc: "Audit existing business workflows to improve reliability, cut manual steps, and keep data in sync across every connected system.",
  },
  {
    title: "Data Validation & Formatting",
    desc: "Write JavaScript functions that validate, transform, and standardize data before it reaches your APIs and automations — fewer errors, cleaner records.",
  },
  {
    title: "Data Scraping",
    desc: "Build web scraping pipelines with Playwright and JavaScript that collect, monitor, and report on data, with screenshots for auditing.",
  },
  {
    title: "Software Development",
    desc: "Build responsive web and mobile apps that integrate REST APIs, databases, authentication, and automation services to solve real business problems.",
  },
  {
    title: "Data Cleaning",
    desc: "Remove duplicates and invalid entries, strip HTML, and standardize phone numbers and emails so your data is accurate and usable.",
  },
];

export const ADMIN_SKILLS = [
  "CRM Management",
  "Data Entry",
  "Formatting & Sorting Data",
  "File Organization & Cloud Management",
  "Online Research & Report Generation",
  "Campaigns",
];

export const PROJECTS: Project[] = [
  {
    title: "Lead-to-Contract Automation",
    client: "Sleepy Oak System LLC (Real Estate)",
    summary:
      "Built an end-to-end n8n workflow that automatically retrieves client and property data from Tape CRM, populates contract templates, and generates documents with minimal manual input.",
    outcome:
      "Reduced manual administrative work by automating lead processing, document generation, and data merging, resulting in a faster and more efficient contract workflow.",
    tools: ["N8n", "Tape CRM", "Make.com", "DocuSign"],
    image: "",
  },
  {
    title: "AI Voice Follow-up System",
    client: "Sleepy Oak System LLC (Real Estate)",
    summary:
      "Deployed a Vapi AI voice agent that automatically calls newly added CRM leads to qualify prospects, gather key information about their recent signup, and identify their needs before handing them off for further follow-up.",
    outcome:
      "Automated the initial lead qualification process, reducing manual outreach while ensuring consistent follow-up and capturing structured customer information in the CRM.",
    tools: ["Vapi", "Tape CRM", "n8n"],
    image: "",
  },
  {
    title: "Bridge Call Automation",
    client: "Sleepy Oak System LLC (Real Estate)",
    summary:
      "Built an automated workflow that initiates a bridge call between the assigned admin and the client shortly before a scheduled meeting, ensuring both parties are connected without manual intervention.",
    outcome:
      "Reduced manual coordination by automatically connecting admins and clients for scheduled meetings, improving response times and the overall meeting experience.",
    tools: ["Tape CRM", "n8n", "Twilio"],
    image: "",
  },
  {
    title: "WhatsApp Notification Integration",
    client: "Sleepy Oak System LLC (Real Estate)",
    summary:
      "Integrated WhatsApp messaging into internal workflows to automatically notify administrators of important events and send timely updates and communications to clients.",
    outcome:
      "Improved communication by automating internal notifications and client messaging, reducing manual follow-ups and ensuring timely delivery of important updates.",
    tools: ["WhatsApp", "OpenWA", "n8n"],
    image: "",
  },
  {
    title: "Contract Records Monitoring",
    client: "Sleepy Oak System LLC (Real Estate)",
    summary:
      "Built an automated Playwright and n8n workflow that periodically scrapes contract records, detects newly added or updated entries, and captures screenshots to maintain an audit trail of document numbers and record changes.",
    outcome:
      "Automated contract record monitoring, reducing manual checks while providing a reliable history of document updates for tracking and verification.",
    tools: ["n8n", "Playwright"],
    image: "",
  },
  {
    title: "CRM Pipeline Rebuild",
    client: "Sleepy Oak System LLC (Real Estate)",
    summary:
      "Led the migration of CRM workflows from Tape CRM to Zoho CRM, rebuilding automation for lead management, contract generation, and electronic signature processes while preserving existing business logic.",
    outcome:
      "Successfully transitioned core CRM operations to Zoho, improving workflow reliability and reducing manual effort in document generation and signing.",
    tools: ["Zoho CRM", "Tape CRM", "n8n", "JavaScript", "Zoho Sign"],
    image: "",
  },
  {
    title: "DMSAT Eye Foundation",
    client: "Local Eye Hospital",
    summary:
      "Developed a modern, responsive website for an eye hospital using Next.js. The site includes a content management system that allows the client to easily update text, images, and other website content without requiring developer assistance.",
    outcome:
      "Delivered a fast, user-friendly website with a flexible content management solution, enabling the client to keep their website up to date independently.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    image: doc,
    links: [
      {
        label: "View Site",
        href: "https://www.dmsateyefoundation.com/",
      },
    ],
  },
  {
    title: "Student QR Attendance System",
    client: "Local Client",
    summary:
      "Developed a student attendance application using Flutter that enables event organizers to verify attendance by scanning QR codes. The app supports both online and offline operation by caching attendance data locally and synchronizing with Supabase when an internet connection is available.",
    outcome:
      "Streamlined the attendance process by providing fast QR-based check-ins, reducing manual record-keeping, and ensuring reliable data collection even without an internet connection.",
    tools: ["Flutter", "Dart", "Hive", "Supabase"],
    image: citecode,
    links: [
      {
        label: "View Github",
        href: "https://github.com/japoy143/qr-app",
      },
    ],
  },
  {
    title: "Wordywoodpicker",
    client: "Personal Project / Capstone",
    summary:
      "Developed an educational word-guessing game that challenges players to identify computer-related terms from a randomized set of letters. The game features three difficulty categories and is designed to make learning computer terminology more engaging and interactive.",
    outcome:
      "Provided students with a fun and interactive way to reinforce their knowledge of computer-related terms and technical jargon.",
    tools: ["Flutter", "Dart", "Hive"],
    image: wordy,
    links: [
      {
        label: "View Github",
        href: "https://github.com/japoy143/Wordywoodpicker_app",
      },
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
    desc: "End-to-end automated flows using n8n or Make.com: lead routing, follow-up sequences, task creation, and notifications running automatically.",
  },
  {
    title: "Platform Integrations",
    desc: "Connecting your CRM, communication tools, and document systems so data moves between them without manual entry.",
  },
  {
    title: "Communication Automation",
    desc: "Automated WhatsApp, SMS, and voice follow-ups via Twilio and Vapi, triggered by pipeline events at every stage.",
  },
  {
    title: "Document Workflow",
    desc: "Automated document generation and e-signature workflows using CRM data, integrated with Zoho Sign and DocuSign.",
  },
  {
    title: "AI Voice Agents",
    desc: "Vapi-powered voice bots that qualify leads, answer common questions, and push results back into your CRM — running 24/7 without an agent on the line.",
  },
  {
    title: "Website Development",
    desc: "Modern, responsive websites built with React and Next.js, designed for speed, SEO, and lead generation.",
  },
  {
    title: "Funnels",
    desc: "High-converting landing pages and sales funnels that capture leads, automate follow-ups, and improve conversion rates.",
  },
  {
    title: "Mobile Development",
    desc: "Cross-platform mobile applications with API integrations, CRM connectivity, and automation to support your business workflows.",
  },
];

export const CONTACT_LINKS = [
  {
    icon: "📧",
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

export const SKILLS: Skill[] = [
  {
    name: "HTML",
    desc: "Building semantic and accessible web page structures.",
  },
  {
    name: "CSS",
    desc: "Creating responsive, modern, and user-friendly interfaces.",
  },
  {
    name: "JavaScript",
    desc: "Developing interactive web applications and custom automation logic.",
  },
  {
    name: "Python",
    desc: "Writing scripts for automation, data processing, and backend tasks.",
  },
  {
    name: "React",
    desc: "Building reusable, component-based user interfaces for web applications.",
  },
  {
    name: "n8n",
    desc: "Multi-step workflow automation connecting different tools and platforms.",
  },
  {
    name: "Zoho",
    desc: "Customizing CRM workflows, Deluge functions, and business process automations.",
  },
  {
    name: "VAPI",
    desc: "Integrating AI voice assistants with APIs and automated workflows.",
  },
  {
    name: "Twilio",
    desc: "Implementing SMS, voice, and communication workflows through APIs.",
  },
  {
    name: "WhatsApp",
    desc: "Automating WhatsApp messaging and customer communication workflows.",
  },
  {
    name: "Square Payment",
    desc: "Integrating payment processing and transaction workflows into applications.",
  },
  {
    name: "Tape App",
    desc: "Managing and optimizing automations for seamless data flow across systems.",
  },
  {
    name: "Make.com",
    desc: "Building webhook-driven automations, including PDF generation, filling, and merging.",
  },
  {
    name: "Go High Level",
    desc: "CRM and funnel automation for lead management and follow-ups.",
  },
  {
    name: "Zapier",
    desc: "Connecting apps and automating repetitive tasks without custom code.",
  },
];

export const TAGS = [
  "Workflow Automation",
  "Webhook Integrations",
  "Data Cleaning",
  "CRM Management",
  "Virtual Assistance",
  "Document Automation",
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Automation Developer",
    company: "Sleepy Oak System LLC (Real Estate)",
    period: "2025 – Current",
    desc: "Designing and maintaining workflow automations to streamline document processing, including automating PDF generation, filling, and merging using webhooks in n8n. Managing and optimizing automations within the Tape app for seamless data flow across systems, using JavaScript to format and validate data before it passes through webhooks, and cleaning lead data in Excel (removing HTML markup, standardizing phone numbers and emails).",
  },
  {
    role: "Freelance Developer",
    company: "Local Clients",
    period: "2023 – 2024",
    desc: "Developed custom websites and mobile applications tailored to clients' business needs, helping them streamline processes and establish a strong online presence.",
  },
  {
    role: "Administrative Assistant Intern",
    company: "Internship",
    period: "2023",
    desc: "Managed data entry and formatting, created graphics, organized documents, and assisted clients with forms and administrative tasks.",
  },
];
