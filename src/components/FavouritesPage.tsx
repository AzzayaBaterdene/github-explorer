import { Link } from "react-router";
import { useFavourites } from "../favourites/FavouritesProvider";
import { RepoCard } from "./RepoCard";

export function FavouritesPage() {
  const { favourites, dispatch } = useFavourites();
  if (favourites.length === 0) {
    return (
      <>
        <h1>No favourites</h1>
        <Link to="/">Go back to Home Page</Link>
      </>
    );
  }

  const sortedFavouriteList = [...favourites].sort((a, b) =>
    b.savedAt.localeCompare(a.savedAt),
  );

  const favCount = favourites.length;
  return (
    <>
      <h1>Total favourite repos: {favCount} </h1>
      <button type="button" onClick={() => dispatch({ type: "cleared" })}>
        Clear all
      </button>
      <ul>
        {sortedFavouriteList.map((repo) => (
          <li key={repo.id}>
            <RepoCard repo={repo} />
          </li>
        ))}
      </ul>
    </>
  );
}
