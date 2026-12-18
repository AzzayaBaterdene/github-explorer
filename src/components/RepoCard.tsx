import { Link } from "react-router";
import { formatCount, timeAgo } from "../lib/format";
import type { RepoCardData } from "../lib/github-types";
// import { useFavourites } from "../favourites/FavouritesProvider";
// import { toFavourite } from "../lib/favourites";
import { FavouriteButton } from "./FavouriteButton";
import { QuickViewButton } from "./QuickViewButton";

type RepoCardProps = {
  // repo: Repo;
  repo: RepoCardData;
  // onToggleFavourite: (id: number) => void;
  // isFavourite: boolean;
};

export function RepoCard({
  repo,
  // onToggleFavourite,
  // isFavourite,
}: RepoCardProps) {
  return (
    <div className="flex flex-col gap-2 py-3">
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 break-words font-semibold">
          {/* Links inside the app to the repo page (the GitHub link lives there). full_name isn't encoded: GitHub names only use letters, digits, - _ and ., which encodeURIComponent leaves unchanged, and its "/" has to stay. */}
          <Link
            to={`/repos/${repo.full_name}`}
            className="text-accent underline-offset-2 hover:underline"
          >
            {repo.name}
            {/* A new tab is a surprise for screen-reader users unless it's announced */}
            {/* <span className="sr-only"> (opens in a new tab)</span> */}
          </Link>
        </h3>

        <div className="flex shrink-0 items-center gap-2">
          <FavouriteButton repo={repo} />
          <QuickViewButton repo={repo} />
        </div>
      </div>

      {repo.description ? (
        <p className="break-words">{repo.description}</p>
      ) : (
        <p className="italic text-muted">No description</p>
      )}

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        {repo.language && (
          <span className="inline-flex items-center gap-1">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full bg-muted"
            />
            {repo.language}
          </span>
        )}
        <span>
          <span aria-hidden="true">⭐ </span>
          {formatCount(repo.stargazers_count)}
          <span className="sr-only"> stars</span>
        </span>
        <span>
          <span aria-hidden="true">🍴 </span>
          {formatCount(repo.forks_count)}
          <span className="sr-only"> forks</span>
        </span>
        <span>Updated {timeAgo(repo.updated_at)}</span>
      </div>
    </div>
  );
}
