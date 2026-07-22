import { PROJECTS } from "../data";

export default function Projects() {
  // Pick the first project that has an image to feature in the big card below.
  const featured = PROJECTS.find((p) => p.image);

  return (
    <section>
      <h1 className="text-4xl mb-2">Projects</h1>
      <p className="text-muted max-w-[60ch] mb-8">
        A few automation and CRM builds I've shipped for real estate clients.
      </p>

      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
        {PROJECTS.map((p) => (
          <article
            key={p.title}
            className="bg-card border border-border rounded-xl p-5"
          >
            <h3 className="text-base font-semibold mb-2">{p.title}</h3>
            <p className="text-accent text-sm mb-2">{p.client}</p>
            <p className="text-muted text-sm leading-relaxed">{p.summary}</p>
            <p className="text-muted text-sm leading-relaxed mt-3">
              <strong className="text-neutral-900">Outcome:</strong> {p.outcome}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {p.tools.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 border border-border rounded-full text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 mb-5">
        <h2 className="text-2xl">Featured Project</h2>
      </div>

      {featured ? (
        <article className="grid grid-cols-1 md:grid-cols-2 bg-card border border-border rounded-2xl overflow-hidden mt-4">
          <img
            src={featured.image}
            alt={featured.title}
            className="w-full h-full min-h-65 object-cover"
          />
          <div className="p-8 flex flex-col justify-center">
            <p className="text-accent text-sm mb-1.5">{featured.client}</p>
            <h3 className="text-2xl mb-2">{featured.title}</h3>
            <p className="text-muted leading-relaxed">{featured.summary}</p>
            <p className="text-muted leading-relaxed mt-3">
              <strong className="text-neutral-900">Outcome:</strong>{" "}
              {featured.outcome}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {featured.tools.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 border border-border rounded-full text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </article>
      ) : (
        <article className="grid grid-cols-1 md:grid-cols-2 bg-card border border-border rounded-2xl overflow-hidden mt-4">
          <div className="flex items-center justify-center min-h-65 bg-linear-to-br from-accent-soft to-card text-accent text-5xl">
            🗂️
          </div>
          <div className="p-8 flex flex-col justify-center">
            <p className="text-muted leading-relaxed">
              Add an <code>image</code> field to a project in{" "}
              <code>data.ts</code> to showcase it here.
            </p>
          </div>
        </article>
      )}
    </section>
  );
}
