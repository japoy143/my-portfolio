import { PROJECTS } from "../data";

export default function Projects() {
  // Projects with images are shown as compact showcase cards instead of the plain list.
  const showcased = PROJECTS.filter((p) => p.image);
  const listOnly = PROJECTS.filter((p) => !p.image);

  return (
    <section>
      <h1 className="text-4xl mb-2">Projects</h1>
      <p className="text-muted max-w-[60ch] mb-8">
        A few things I've built and shipped.
      </p>

      {listOnly.length > 0 && (
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
          {listOnly.map((p) => (
            <article
              key={p.title}
              className="bg-card border border-border rounded-xl p-5"
            >
              <h3 className="text-base font-semibold mb-2">{p.title}</h3>
              <p className="text-accent text-sm mb-2">{p.client}</p>
              <p className="text-muted text-sm leading-relaxed text-justify">
                {p.summary}
              </p>
              <p className="text-muted text-sm leading-relaxed mt-3 text-justify">
                <strong className="text-neutral-900">Outcome:</strong>{" "}
                {p.outcome}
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
              {p.links && p.links.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-4">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-accent font-medium hover:underline"
                    >
                      {l.label} →
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {showcased.length > 0 && (
        <>
          <div className={listOnly.length > 0 ? "mt-12 mb-5" : "mb-5"}>
            <h2 className="text-2xl">Showcase</h2>
            <p className="text-muted max-w-[60ch] mt-1">
              A closer look at select projects, with screenshots.
            </p>
          </div>

          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {showcased.map((p) => (
              <article
                key={p.title}
                className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full aspect-video object-cover bg-white "
                />
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-accent text-sm mb-1">{p.client}</p>
                  <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                  <p className="text-muted text-sm leading-relaxed flex-1 text-justify">
                    {p.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {p.tools.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 border border-border rounded-full text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.links && p.links.length > 0 && (
                    <div className="flex flex-wrap gap-3 mt-4">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-accent font-medium hover:underline"
                        >
                          {l.label} →
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
