import { Link } from "react-router-dom";
import { TOOLS, AUTOMATION_SKILLS, ADMIN_SKILLS } from "../data";

const PIPELINE = [
  { label: "New Lead" },
  { label: "Auto-Qualify" },
  { label: "Generate Contract" },
  { label: "Notify Team" },
];

const STATS = [
  { value: "3+", label: "Years in automation" },
  { value: "10+", label: "Workflows shipped" },
  { value: "US / UK / AU", label: "Client timezones covered" },
];

export default function Home() {
  return (
    <section>
      <div className="pt-4 pb-14 border-b border-border mb-14">
        <p className="font-mono text-xs text-accent tracking-wide mb-3">
          AUTOMATION DEVELOPER · VIRTUAL ASSISTANT
        </p>
        <h1 className="font-display text-4xl md:text-5xl leading-tight max-w-[18ch] mb-4 text-ink">
          I build the systems that run your business while you sleep.
        </h1>
        <p className="text-muted max-w-[58ch] text-[1.05rem] leading-relaxed">
          Currently an Automation Developer at a U.S. real estate company,
          designing workflows that handle document generation, lead
          qualification, and cross-platform data sync — end to end, with minimal
          manual input.
        </p>

        <div className="flex gap-3 flex-wrap mt-7">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 bg-accent text-white px-5 py-3 rounded-lg text-sm font-semibold hover:opacity-90"
          >
            See my work →
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 border border-border text-ink px-5 py-3 rounded-lg text-sm font-semibold hover:border-accent hover:text-accent"
          >
            Start a project
          </Link>
        </div>

        <div className="mt-12 bg-card border border-border rounded-2xl p-6 md:p-8 overflow-hidden">
          <p className="font-mono text-xs text-muted mb-6">
            A real workflow I've shipped for a client, simplified:
          </p>
          <div className="flex flex-col md:flex-row md:items-center gap-0">
            {PIPELINE.map((step, i) => (
              <div key={step.label} className="flex md:flex-1 items-center">
                <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2 w-full">
                  <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
                  <span className="font-mono text-xs md:text-sm text-ink">
                    {step.label}
                  </span>
                </div>
                {i < PIPELINE.length - 1 && (
                  <div className="hidden md:block flex-1 h-px bg-border relative mx-2">
                    <span
                      className="absolute -inset-y-0.5 left-0 w-2 h-2 rounded-full bg-teal"
                      style={{
                        offsetPath: "path('M0 1 H100')",
                        animation: "flow 3s linear infinite",
                      }}
                    />
                  </div>
                )}
                {i < PIPELINE.length - 1 && (
                  <div className="md:hidden w-px h-6 bg-border ml-[4.5px] my-1" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="border border-border rounded-xl p-4 bg-card"
            >
              <div className="font-display text-xl text-ink">{s.value}</div>
              <div className="text-muted text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <h2 className="font-display text-2xl mb-1 text-ink">What I Do</h2>
        <p className="text-muted max-w-[60ch]">
          Real automation work I handle day to day — not just theory.
        </p>
      </div>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-14">
        {AUTOMATION_SKILLS.map((s) => (
          <article
            key={s.title}
            className="bg-card border border-border rounded-xl p-5"
          >
            <h3 className="font-display text-base font-semibold mb-2 text-ink">
              {s.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
          </article>
        ))}
      </div>

      <div className="mb-5">
        <h2 className="font-display text-2xl mb-1 text-ink">
          Software & Tools
        </h2>
        <p className="text-muted max-w-[60ch]">
          Platforms I use regularly to build and manage automations.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 mb-14">
        {TOOLS.map((t) => (
          <span
            key={t}
            className="font-mono text-xs px-3 py-2 border border-border rounded-lg bg-card text-ink"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mb-5">
        <h2 className="font-display text-2xl mb-1 text-ink">
          Administrative Support
        </h2>
        <p className="text-muted max-w-[60ch]">
          On top of automation, I also handle day-to-day virtual assistant work.
        </p>
      </div>
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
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
