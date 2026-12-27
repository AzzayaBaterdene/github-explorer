import { Link } from "react-router";
import { Card } from "./Card";
import { useRequest } from "../hooks/useRequest";
import { errorMessage } from "../lib/error-message";
import { formatCount, languagePercentages, timeAgo } from "../lib/format";
import { getRepo, getRepoByFullName } from "../lib/github";
import type { RepoDetail } from "../lib/github-types";
import { FavouriteButton } from "./FavouriteButton";
import { useRepoQuery } from "../features/users/queries";
import { LanguageBar } from "./LanguageBar";
import { LanguagesSection } from "./LanguagesSection";

// Module-level so useRequest gets the same `load` every render (an inline arrow would refetch in a loop).
// useRequest passes one argument, so owner and repo travel as "owner/repo"; GitHub names can't contain "/".
// async so the throw below becomes a rejection that useRequest's .catch handles (a plain throw would skip it).

type RepoPageProps = {
  owner: string;
  repo: string;
};

export function RepoPage({ owner, repo }: RepoPageProps) {
  // const state = useRequest(getRepoByFullName, `${owner}/${repo}`);
  const fullName = `${owner}/${repo}`;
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
          {errorMessage(state.error, {
            kind: "repository",
            name: fullName,
          })}
        </p>
      );

    case "success": {
      const repoData = state.data;
      return (
        <Card title={repoData.name}>
          <div className="flex flex-col gap-4">
            {repoData.description ? (
              <p className="break-words">{repoData.description}</p>
            ) : (
              <p className="italic text-muted">No description</p>
            )}

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              {repoData.language && (
                <span className="inline-flex items-center gap-1">
                  <span
                    aria-hidden="true"
                    className="size-2.5 rounded-full bg-muted"
                  />
                  {repoData.language}
                </span>
              )}
              <span>
                <span aria-hidden="true">⭐ </span>
                {formatCount(repoData.stargazers_count)}
                <span className="sr-only"> stars</span>
              </span>
              <span>
                <span aria-hidden="true">🍴 </span>
                {formatCount(repoData.forks_count)}
                <span className="sr-only"> forks</span>
              </span>
              <span>Updated {timeAgo(repoData.updated_at)}</span>
            </div>

            {/* Only render the list when there's something in it: an empty <ul> is announced as "list, 0 items" */}
            {repoData.topics.length > 0 && (
              <ul aria-label="Topics" className="flex flex-wrap gap-2">
                {repoData.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-border bg-bg px-3 py-1 text-sm"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-4">
              <Link
                to={`/users/${encodeURIComponent(repoData.owner.login)}`}
                className="text-accent underline-offset-2 hover:underline"
              >
                More by {repoData.owner.login}
              </Link>
              <a
                href={repoData.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-accent underline-offset-2 hover:underline"
              >
                View on GitHub
                {/* A new tab is a surprise for screen-reader users unless it's announced */}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <FavouriteButton repo={repoData} />
            </div>
          </div>
          <LanguagesSection fullName={fullName} />
        </Card>
      );
    }

    default: {
      const unhandled: never = state;
      return unhandled;
    }
  }
}
