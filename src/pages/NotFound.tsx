import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section>
      <h1 className="font-display text-4xl mb-2 text-ink">404</h1>
      <p className="text-muted max-w-[60ch] mb-8">That page doesn't exist.</p>
      <Link
        to="/"
        className="text-xs px-2.5 py-1 border border-border rounded-full text-muted hover:border-accent hover:text-accent"
      >
        ← Back home
      </Link>
    </section>
  );
}
