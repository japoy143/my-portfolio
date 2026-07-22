import { useState } from "react";
import { CONTACT_LINKS } from "../data";

// Go to https://formspree.io, create a free form, and paste your form ID below.
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section>
      <h1 className="text-4xl mb-2">Contact</h1>
      <p className="text-muted max-w-[60ch] mb-8">
        Have a workflow to automate or a CRM to clean up? Let's talk.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-1.5">
            <label htmlFor="name" className="text-sm text-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="p-3 rounded-lg border border-border bg-card focus:outline-none focus:border-accent"
            />
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="email" className="text-sm text-muted">
              Your email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="p-3 rounded-lg border border-border bg-card focus:outline-none focus:border-accent"
            />
          </div>

          <div className="grid gap-1.5">
            <label htmlFor="message" className="text-sm text-muted">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="p-3 rounded-lg border border-border bg-card focus:outline-none focus:border-accent resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-accent text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>

          {status === "sent" && (
            <p className="text-sm text-green-600 -mt-1">
              Thanks — your message has been sent!
            </p>
          )}

          {status === "error" && (
            <p className="text-sm text-red-600 -mt-1">
              Something went wrong. Please try again or email me directly.
            </p>
          )}
        </form>

        <ul className="list-none p-0 m-0 grid gap-3">
          {CONTACT_LINKS.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-4 py-3.5 border border-border rounded-lg bg-card hover:border-accent"
              >
                <span aria-hidden>{c.icon}</span>
                <span>{c.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
