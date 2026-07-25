import { EXPERIENCE } from "../data";

export default function Experience() {
  return (
    <section>
      <h1 className="text-4xl mb-2">Experience</h1>
      <p className="text-muted max-w-[60ch] mb-8">
        Where I've been building automation and CRM systems.
      </p>
      <div>
        {EXPERIENCE.map((e) => (
          <div
            key={e.role + e.period}
            className="relative border-l-2 border-border pl-5 pb-6"
          >
            <span className="absolute -left-1.5 top-1 w-2.5 h-2.5 rounded-full bg-accent" />
            <div className="text-muted text-xs">{e.period}</div>
            <h2 className="text-xl mt-1 mb-0.5">{e.role}</h2>
            <p className="text-accent mt-1 mb-2">{e.company}</p>
            <p className="text-muted text-justify">{e.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
