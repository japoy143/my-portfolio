import { Link } from "react-router-dom";

const TOOLS = [
  "HTML",
  "Css",
  "Javascript",
  "Python",
  "React",
  "n8n",
  "Go High Level",
  "Zapier",
  "Tape App",
  "Zoho",
  "VAPI",
  "Twilio",
  "Whatsapp",
  "Make.com",
  "Square Payment",
];

const AUTOMATION_SKILLS = [
  {
    title: "Workflow Automation",
    desc: "Design and maintain automations that streamline document processing including PDF generation, filling, and merging via webhooks in Make.com.",
  },
  {
    title: "System Optimization",
    desc: "Manage and optimize automations inside the Tape app, ensuring seamless data flow across connected systems.",
  },
  {
    title: "Data Validation & Formatting",
    desc: "Use JavaScript to properly format and validate data before passing it through webhooks, keeping automations reliable.",
  },
  {
    title: "Data Cleaning",
    desc: "Clean and sanitize lead information in Excel removing HTML markup and standardizing phone numbers and emails for accuracy.",
  },
];

const ADMIN_SKILLS = [
  "CRM Management",
  "Data Entry",
  "Formatting & Sorting Data",
  "File Organization & Cloud Management",
  "Online Research & Report Generation",
  "Campaigns",
];

export default function Home() {
  return (
    <section>
      <div className="pt-8 pb-12 border-b border-border mb-12">
        <h1 className="text-4xl md:text-[2.75rem] leading-tight max-w-[20ch] mb-2">
          Your Dedicated Automation Developer & Virtual Assistant
        </h1>
        <p className="text-muted max-w-[60ch] text-[1.05rem]">
          I help businesses streamline systems, automate workflows, and scale
          without the manual busywork. Currently an Automation Developer at a
          real estate company, where I design and maintain automations that
          handle document processing, data validation, and cross-platform
          workflows end to end.
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {[
            "Automation",
            "Workflow Design",
            "Data Cleaning",
            "Virtual Assistance",
          ].map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 border border-border rounded-full text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-3 flex-wrap mt-7">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 bg-accent text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90"
          >
            See my work →
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 border border-border text-neutral-900 px-5 py-2.5 rounded-lg text-sm font-semibold hover:border-accent hover:text-accent"
          >
            Get in touch
          </Link>
        </div>
      </div>

      <div className="mb-5">
        <h2 className="text-2xl mb-1">What I Do</h2>
        <p className="text-muted max-w-[60ch]">
          Real automation work I handle day to day not just theory.
        </p>
      </div>
      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(260px,1fr))] mb-12">
        {AUTOMATION_SKILLS.map((s) => (
          <article
            key={s.title}
            className="bg-card border border-border rounded-xl p-5"
          >
            <h3 className="text-base font-semibold mb-2">{s.title}</h3>
            <p className="text-muted text-sm leading-relaxed text-justify">
              {s.desc}
            </p>
          </article>
        ))}
      </div>

      <div className="mb-5">
        <h2 className="text-2xl mb-1">Software & Tools</h2>
        <p className="text-muted max-w-[60ch]">
          Platforms I use regularly to build and manage automations.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 mb-12">
        {TOOLS.map((t) => (
          <span
            key={t}
            className="text-sm px-3.5 py-2 border border-border rounded-lg bg-card text-neutral-900"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mb-5">
        <h2 className="text-2xl mb-1">Administrative Support</h2>
        <p className="text-muted max-w-[60ch]">
          On top of automation, I also handle day-to-day virtual assistant work.
        </p>
      </div>
      <div className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
        {ADMIN_SKILLS.map((s) => (
          <div
            key={s}
            className="bg-card border border-border rounded-xl p-4 text-sm text-muted"
          >
            {s}
          </div>
        ))}
      </div>
    </section>
  );
}
