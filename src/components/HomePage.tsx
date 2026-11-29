import { Link } from "react-router";

const SUGGESTED_USERS = ["octocat", "gaearon"];
export function HomePage() {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">Explore GitHub users</h2>
      <p className="text-muted">try one of these:</p>
      <ul className="flex flex-wrap gap-2">
        {SUGGESTED_USERS.map((login) => (
          <li key={login}>
            <Link
              to={`/users/${encodeURIComponent(login)}`}
              className="rounded-full border border-border bg-surface hover:bg-bg text-accent px-3 py-1"
            >
              {login}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
