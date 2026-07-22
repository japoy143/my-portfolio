import { Link } from "react-router-dom";
import { TAGS } from "../data";

export default function Home() {
  return (
    <section>
      <div className="pt-8 pb-12 border-b border-border mb-12">
        <span className="inline-block text-accent bg-accent-soft text-sm font-semibold px-3 py-1.5 rounded-full mb-4">
          Available for new projects
        </span>
        <h1 className="text-4xl md:text-[2.75rem] leading-tight max-w-[18ch] mb-2">
          Automation & CRM Specialist
        </h1>
        <p className="text-muted max-w-[55ch] text-[1.05rem] mb-0">
          I help real estate teams replace manual admin work with automated
          lead-to-contract systems, AI voice follow-ups, and clean CRM pipelines
          that actually get used.
        </p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {TAGS.map((t) => (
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

        <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-4 mt-10">
          <div className="bg-card border border-border rounded-xl px-5 py-4">
            <div className="text-2xl font-bold text-accent">5+</div>
            <div className="text-xs text-muted mt-1">
              Automation systems shipped
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl px-5 py-4">
            <div className="text-2xl font-bold text-accent">100%</div>
            <div className="text-xs text-muted mt-1">Manual work removed*</div>
          </div>
          <div className="bg-card border border-border rounded-xl px-5 py-4">
            <div className="text-2xl font-bold text-accent">24/7</div>
            <div className="text-xs text-muted mt-1">AI follow-up coverage</div>
          </div>
        </div>
      </div>

      <div className="mt-12 mb-5">
        <h2 className="text-2xl mb-1">How I can help</h2>
        <p className="text-muted max-w-[60ch]">
          A quick look at what I focus on — see the full breakdown on the
          Services page.
        </p>
      </div>
      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
        <article className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-base font-semibold mb-2">
            Lead-to-contract automation
          </h3>
          <p className="text-muted text-sm leading-relaxed">
            Connect forms, CRMs, and e-signature tools so leads move through
            your pipeline without manual data entry.
          </p>
        </article>
        <article className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-base font-semibold mb-2">
            AI voice & chat follow-ups
          </h3>
          <p className="text-muted text-sm leading-relaxed">
            Never miss a lead again with automated, always-on follow-up that
            sounds human.
          </p>
        </article>
        <article className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-base font-semibold mb-2">
            CRM cleanup & workflows
          </h3>
          <p className="text-muted text-sm leading-relaxed">
            Turn a messy CRM into a single source of truth with automated
            stages, tags, and reminders.
          </p>
        </article>
      </div>
    </section>
  );
}
