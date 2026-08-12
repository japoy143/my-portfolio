import { useState } from "react";
import { CONTACT_LINKS } from "../data";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const tapeUrl = import.meta.env.VITE_TAPE_URL;

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;

    if (!tapeUrl) {
      console.error("Tape URL is not configured");
      setStatus("error");
      return;
    }

    try {
      const payload = {
        name: name,
        email: email,
        message: message,
      };

      const data = JSON.stringify(payload);
      const response = await fetch(tapeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: data,
      });

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      setStatus("sent");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <section>
      <p className="font-mono text-xs text-accent tracking-wide mb-2">
        GET IN TOUCH
      </p>
      <h1 className="font-display text-4xl mb-2 text-ink">Contact</h1>
      <p className="text-muted max-w-[60ch] mb-2">
        Have a workflow to automate or a CRM to clean up? Let's talk.
      </p>
      <p className="text-muted text-sm max-w-[60ch] mb-10 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-teal inline-block shrink-0" />
        Based in the Philippines (GMT+8) · Typically replies within 24 hours ·
        Comfortable overlapping with US, UK, and AU hours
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
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              required
              className="p-3 rounded-lg border border-border bg-card focus:outline-none focus:border-accent resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-accent text-white px-5 py-3 rounded-lg text-sm font-semibold hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>

          {status === "sent" && (
            <p className="text-sm text-teal -mt-1">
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
