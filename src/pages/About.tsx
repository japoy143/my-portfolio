import { useState } from "react";
import { SKILLS } from "../data";
import me from "../../src/assets/imgs/me.png";

// Put your photo at: public/profile.jpg (or change the path below)
const PROFILE_IMAGE = me;
const INITIALS = "RL";

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section>
      <div className="flex items-center gap-7 mb-8 flex-wrap">
        {!imgError ? (
          <img
            src={PROFILE_IMAGE}
            alt="Rainier Lesondato"
            className="w-30 h-30 rounded-full object-cover object-top border-2 border-border bg-card relative top-2 shrink-0"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-30 h-30 rounded-full bg-accent-soft text-accent flex items-center justify-center text-3xl font-bold relative top-2 shrink-0">
            {INITIALS}
          </div>
        )}
        <div>
          <h1 className="text-4xl mb-1">About</h1>
          <p className="text-muted m-0">
            Automation & CRM specialist, real estate focus
          </p>
        </div>
      </div>

      <p className="text-muted max-w-[60ch] mb-8 text-justify">
        Hi, I'm Rainier! I'm an Automation and CRM Specialist who helps real
        estate businesses simplify their day-to-day operations. I love turning
        messy spreadsheets, missed follow-ups, and time consuming paperwork into
        smooth, automated workflows that save time, reduce errors, and help
        teams focus on what matters most closing more deals and building better
        client relationships.
      </p>

      <h2 className="text-xl mt-8 mb-4">Skills & Tools</h2>
      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">
        {SKILLS.map((s) => (
          <article
            key={s.name}
            className="bg-card border border-border rounded-xl p-5"
          >
            <h3 className="text-base font-semibold mb-2">{s.name}</h3>
            <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
