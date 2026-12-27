// import { useReducer } from "react";
import type { Repo } from "../lib/github-types";
import { filterAndSortRepos, languageOptions } from "../lib/repoFilters";
import { RepoToolbar } from "./RepoToolbar";
import { RepoList } from "./RepoList";
import { filtersReducer, type FiltersAction } from "../lib/filtersReducer";
import { useSearchParams } from "react-router";
import { parseRepoFilters, serializeRepoFilters } from "../lib/repoFiltersUrl";
import { useFavourites } from "../favourites/FavouritesProvider";

type RepoBrowserProps = {
  repos: Repo[];
  // favouriteIds: number[];
  // onToggleFavourite: (id: number) => void;
};

export function RepoBrowser({
  repos,
  // favouriteIds,
  // onToggleFavourite,
}: RepoBrowserProps) {
  // const [filters, dispatch] = useReducer(filtersReducer, DEFAULT_FILTERS);
  const { favourites } = useFavourites();

  // snapshots → ids, calculated each render
  const favouriteIds = favourites.map((item) => item.id);
  const [params, setParams] = useSearchParams();
  const filters = parseRepoFilters(params);
  // The URL is the store: filters are parsed from it every render (never copied into state).
  // The reducer still decides the next filters; typing in the search replaces the history entry,
  // every other change pushes, so Back undoes a choice, not a letter.

  function handleAction(action: FiltersAction) {
    const next = filtersReducer(filters, action);
    const replace = action.type === "queryChanged";
    setParams(
      (prev) => {
        const params = new URLSearchParams(serializeRepoFilters(next));
        const page = prev.get("page"); // keep the page the user is on
        if (page) params.set("page", page);
        return params;
      },
      { replace },
    );
  }

  if (repos.length === 0) {
    return <p className="text-muted">This user has no public repositories.</p>;
  }

  // derived during render: never stored, so never stale
  const visible = filterAndSortRepos(repos, filters, favouriteIds);
  const languages = languageOptions(repos);

  return (
    // The parent owns the spacing between toolbar, count and list
    <div className="flex flex-col gap-4">
      <RepoToolbar
        filters={filters}
        languages={languages}
        onAction={handleAction}
      />
      <p className="text-sm text-muted">
        Showing {visible.length} of {repos.length} on this page
      </p>
      {visible.length === 0 ? (
        <p className="text-muted">No repositories match your filters.</p>
      ) : (
        <RepoList
          repos={visible}
          favouriteIds={favouriteIds}
          // onToggleFavourite={onToggleFavourite}
        />
      )}
    </div>
  );
}
