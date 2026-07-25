import { EXPERIENCE } from "../data";

export default function Experience() {
  return (
    <section>
      <p className="font-mono text-xs text-accent tracking-wide mb-2">
        CAREER TIMELINE
      </p>
      <h1 className="font-display text-4xl mb-2 text-ink">Experience</h1>
      <p className="text-muted max-w-[60ch] mb-10">
        Where I've been building automation and CRM systems.
      </p>
      <div>
        {EXPERIENCE.map((e) => (
          <div
            key={e.role + e.period}
            className="relative border-l-2 border-border pl-6 pb-8"
          >
            <span className="absolute -left-1.75 top-1 w-3 h-3 rounded-full bg-accent border-2 border-white" />
            <div className="font-mono text-xs text-muted mb-1">{e.period}</div>
            <h2 className="font-display text-xl mb-0.5 text-ink">{e.role}</h2>
            <p className="text-accent mt-1 mb-2 text-sm font-medium">
              {e.company}
            </p>
            <p className="text-muted leading-relaxed max-w-[60ch] text-justify">
              {e.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
