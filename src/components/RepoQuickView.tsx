import { Link } from "react-router";
import { useRequest } from "../hooks/useRequest";
import { errorMessage } from "../lib/error-message";
import { formatCount, timeAgo } from "../lib/format";
import { getRepoByFullName } from "../lib/github";
import { useRepoQuery } from "../features/users/queries";

// Fetches one repo's details while the quick-view modal is open (mounted only when open).
export function RepoQuickView({ fullName }: { fullName: string }) {
  //   const state = useRequest(getRepoByFullName, fullName);
  const state = useRepoQuery(fullName);

  switch (state.status) {
    // case "idle":
    case "pending":
      return (
        <p role="status" className="text-muted">
          Loading repository…
        </p>
      );

    case "error":
      return (
        <p role="alert" className="text-danger">
          {errorMessage(state.error, { kind: "repository", name: fullName })}
        </p>
      );

    case "success": {
      const repo = state.data;
      return (
        <div className="flex flex-col gap-4">
          {/* label/value pairs: screen readers announce each <dt> with its <dd> */}
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="text-muted">License</dt>
            <dd>{repo.license?.name ?? "No license"}</dd>
            <dt className="text-muted">Open issues and PRs</dt>{" "}
            {/* GitHub's count includes PRs */}
            <dd>{formatCount(repo.open_issues_count)}</dd>
            <dt className="text-muted">Default branch</dt>
            <dd>{repo.default_branch}</dd>
            <dt className="text-muted">Created</dt>
            <dd>{new Date(repo.created_at).toLocaleDateString()}</dd>
            <dt className="text-muted">Last push</dt>
            <dd>{timeAgo(repo.pushed_at)}</dd>
          </dl>

          {/* only a real list when there's something in it: an empty <ul> is announced as "list, 0 items" */}
          {repo.topics.length > 0 ? (
            <ul aria-label="Topics" className="flex flex-wrap gap-2">
              {repo.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-border bg-bg px-3 py-1 text-sm"
                >
                  {topic}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm italic text-muted">No topics</p>
          )}

          <Link
            to={`/repos/${fullName}`}
            className="text-accent underline-offset-2 hover:underline"
          >
            Open full page
          </Link>
        </div>
      );
    }

    default: {
      const unhandled: never = state; // a new status becomes a type error here
      return unhandled;
    }
  }
}
