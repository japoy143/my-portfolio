import { SERVICES } from "../data";

export default function Services() {
  return (
    <section>
      <h1 className="text-4xl mb-2">Services</h1>
      <p className="text-muted max-w-[60ch] mb-8">
        Practical automation and CRM services built for real estate teams.
      </p>
      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
        {SERVICES.map((s) => (
          <article
            key={s.title}
            className="bg-card border border-border rounded-xl p-5"
          >
            <h3 className="text-base font-semibold mb-2">{s.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
