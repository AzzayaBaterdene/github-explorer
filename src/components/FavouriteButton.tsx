import { useFavourites } from "../favourites/FavouritesProvider";
import { toFavourite } from "../lib/favourites";
import type { RepoCardData } from "../lib/github-types";

export function FavouriteButton({ repo }: { repo: RepoCardData }) {
  const { favourites, dispatch } = useFavourites();
  const isStarred = favourites.some((item) => item.id === repo.id);

  return (
    <button
      type="button"
      onClick={() =>
        isStarred
          ? dispatch({ type: "removed", id: repo.id })
          : dispatch({ type: "added", data: toFavourite(repo) })
      }
      aria-pressed={isStarred}
      aria-label={isStarred ? `Unstar ${repo.name}` : `Star ${repo.name}`}
      className={`grid size-9 shrink-0 place-items-center rounded-md text-lg hover:bg-bg ${
        isStarred ? "text-warning" : "text-muted"
      }`}
    >
      {isStarred ? "★" : "☆"}
    </button>
  );
}
