import { useState } from "react";
import { SKILLS } from "../data";
import me from "../../src/assets/imgs/me.png";

const PROFILE_IMAGE = me;
const INITIALS = "RL";

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section>
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10 text-center sm:text-left">
        {!imgError ? (
          <img
            src={PROFILE_IMAGE}
            alt="Rainier Lesondato"
            className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover object-top border-2 border-border bg-card shrink-0"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-accent-soft text-accent flex items-center justify-center text-3xl font-display font-bold shrink-0">
            {INITIALS}
          </div>
        )}
        <div>
          <p className="font-mono text-xs text-accent tracking-wide mb-2">
            ABOUT ME
          </p>
          <h1 className="font-display text-4xl mb-1 text-ink">
            Rainier Lesondato II
          </h1>
          <p className="text-muted m-0">
            Automation & CRM specialist, real estate focus · Remote-first
          </p>
        </div>
      </div>

      <p className="text-muted max-w-[60ch] mb-10 leading-relaxed text-justify">
        Hi, I'm Rainier an Automation and CRM Specialist who helps real estate
        businesses simplify their day-to-day operations. I turn scattered CRM
        data, missed follow-ups, and slow paperwork into automated workflows
        that save time, cut errors, and let teams focus on closing deals and
        building client relationships. I work remotely with clients across the
        US, UK, and Australia, and I keep my hours flexible to overlap with
        yours.
      </p>

      <div className="mb-6">
        <h2 className="font-display text-2xl mb-1 text-ink">Skills & Tools</h2>
        <p className="text-muted max-w-[60ch]">
          What I reach for when building out an automation.
        </p>
      </div>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s) => (
          <article
            key={s.name}
            className="bg-card border border-border rounded-xl p-5"
          >
            <h3 className="font-display text-base font-semibold mb-2 text-ink">
              {s.name}
            </h3>
            <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
