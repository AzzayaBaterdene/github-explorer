// src/components/UserPage.tsx
// Two independent requests for one login (profile + repos), each shown in its own card.

import { useRequest } from "../hooks/useRequest";
import { GitHubError, getRepos, getUser } from "../lib/github";
import { errorMessage } from "../lib/error-message";
import type {
  GitHubUser,
  Repo,
  ReposPage,
  RequestState,
} from "../lib/github-types";
import { Card } from "./Card";
import { ProfileCard } from "./ProfileCard";
import { RepoBrowser } from "./RepoBrowser";
import { useEffect, useRef } from "react";
import { useReposQuery, useUserQuery } from "../features/users/queries";
import type { UseQueryResult } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { parsePage } from "../lib/repoFiltersUrl";
import { Pager } from "./Pager";
import { EmptyPageMessage } from "./EmptyPageMessage";

// import { useLocalStorage } from "../hooks/useLocalStorage";
// import { isNumberArray } from "../lib/validator";

type UserPageProps = {
  login: string;
};

// Options: (a) one after the other, (b) in parallel.
// Chose (b): repos don't need anything from the profile, so the wait is the slower of the two,
// not both added together. Two RequestStates, because they can be in different states.
export function UserPage({ login }: UserPageProps) {
  // const [favouriteIds, setFavouriteIds] = useState<number[]>([]);
  // const [favouriteIds, setFavouriteIds] = useLocalStorage(
  //   "favourites",
  //   [] as number[],
  //   isNumberArray,
  // );
  // const favouriteCount = favouriteIds.length;

  // function toggleFavourite(id: number) {
  //   setFavouriteIds((prev) =>
  //     prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
  //   );
  // }

  // const profile = useRequest(getUser, login); // fetch data //replaced by useQuery!
  // const repos = useRequest(getRepos, login); // fetch data // replaced by useQuery!
  // UserPage calls useUser(login) → Query looks up ["github","user",login] → it serves fresh data from the cache, or runs getUser with its signal → ProfileSection switches on the status.
  const [params, setParams] = useSearchParams();
  const page = parsePage(params.get("page"));

  const profile = useUserQuery(login);
  const repos = useReposQuery(login, page);
  const headingRef = useRef<HTMLHeadingElement>(null);

  function goTo(n: number) {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", String(n));
      return next;
    });
  }

  useEffect(() => {
    headingRef.current?.focus();
  }, [login]);

  // If the user doesn't exist, the repos card would only repeat "No user called …".
  const userMissing =
    profile.status === "error" &&
    profile.error instanceof GitHubError &&
    profile.error.kind === "not_found";

  const layout = userMissing
    ? "grid gap-6"
    : "grid gap-6 md:grid-cols-[16rem_minmax(0,1fr)] md:items-start";

  return (
    <>
      <h1 ref={headingRef} tabIndex={-1}>
        {login}
      </h1>
      <div className={layout}>
        <ProfileSection
          state={profile}
          login={login}
          // favouriteCount={favouriteCount}
        />
        {!userMissing && (
          <ReposSection
            state={repos}
            login={login}
            page={page}
            onPage={goTo}
            // favouriteIds={favouriteIds}
            // onToggleFavourite={toggleFavourite}
          />
        )}
      </div>
    </>
  );
}

type SectionProps<T> = {
  state: UseQueryResult<T>;
  // state: UseQueryResult<T>;
  login: string;
};

// A & B
type ProfileSectionProps = SectionProps<GitHubUser> & {
  // favouriteCount: number;
};

type ReposSectionProps = SectionProps<ReposPage> & {
  // favouriteIds: number[];
  // onToggleFavourite: (id: number) => void;
  page: number;
  onPage: (n: number) => void;
};

function ProfileSection({
  state,
  login,
  //  favouriteCount
}: ProfileSectionProps) {
  switch (state.status) {
    // case "idle":
    case "pending":
      return (
        <Card title="Profile">
          <p role="status">Loading profile…</p>
        </Card>
      );

    case "success":
      return (
        <>
          <Card
            title="Profile"
            action={
              <a href={state.data.html_url} target="_blank" rel="noreferrer">
                View on GitHub
              </a>
            }
          >
            <ProfileCard
              user={state.data}
              // favouriteCount={favouriteCount}
            />
          </Card>
        </>
      );

    case "error":
      return (
        <Card title="Profile">
          <p role="alert">
            {errorMessage(state.error, { kind: "user", name: login })}
          </p>
        </Card>
      );

    default: {
      const unhandled: never = state;
      return unhandled;
    }
  }
}

function ReposSection({
  state,
  login,
  page,
  onPage,
  // favouriteIds,
  // onToggleFavourite,
}: ReposSectionProps) {
  switch (state.status) {
    // case "idle":
    case "pending":
      return (
        <Card title="Repositories">
          <p role="status">Loading repositories…</p>
        </Card>
      );

    case "success": {
      const { repos, pagination } = state.data;
      const last = pagination.last ?? page;
      const hasNext = Boolean(pagination.next);
      const pastEnd = repos.length === 0 && page > 1;
      return (
        <Card title="Repositories">
          {/* No key here: App gives UserPage key={login}, which resets everything inside it. */}
          <div
            aria-busy={state.isFetching}
            className={state.isPlaceholderData ? "opacity-60" : undefined}
          >
            {pastEnd ? (
              <EmptyPageMessage page={page} onPage={onPage} />
            ) : (
              <RepoBrowser repos={repos} />
            )}

            {!pastEnd && (last > 1 || page > 1) && (
              <Pager
                page={page}
                last={last}
                hasNext={hasNext}
                onPage={onPage}
                busy={state.isPlaceholderData}
              />
            )}
          </div>
        </Card>
      );
    }

    case "error":
      return (
        <Card title="Repositories">
          <p role="alert">
            {errorMessage(state.error, { kind: "user", name: login })}
          </p>
        </Card>
      );

    default: {
      const unhandled: never = state;
      return unhandled;
    }
  }
}
