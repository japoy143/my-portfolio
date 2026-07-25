import { Link } from "react-router-dom";
import { SERVICES } from "../data";

export default function Services() {
  return (
    <section>
      <p className="font-mono text-xs text-accent tracking-wide mb-2">
        HOW I CAN HELP
      </p>
      <h1 className="font-display text-4xl mb-2 text-ink">Services</h1>
      <p className="text-muted max-w-[60ch] mb-10">
        Practical automation and CRM services built for real estate teams —
        delivered remotely, on your timeline.
      </p>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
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

      <div className="mt-12 border border-border rounded-2xl p-6 md:p-8 bg-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-xl mb-1 text-ink">
            Not sure what you need?
          </h2>
          <p className="text-muted text-sm max-w-[45ch]">
            Tell me what's eating up your team's time and I'll suggest where
            automation pays off first.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-1.5 bg-accent text-white px-5 py-3 rounded-lg text-sm font-semibold hover:opacity-90 shrink-0"
        >
          Get in touch →
        </Link>
      </div>
    </section>
  );
}
