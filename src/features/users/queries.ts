import { useQuery } from "@tanstack/react-query";
import { githubKeys } from "../github/keys";
import { getRepoByFullName, getRepos, getUser } from "../../lib/github";

export function useUserQuery(login: string) {
  return useQuery({
    queryKey: githubKeys.user(login),
    queryFn: ({ signal }) => getUser(login, signal),
  });
}

export function useReposQuery(login: string) {
  return useQuery({
    queryKey: githubKeys.repos(login),
    queryFn: ({ signal }) => getRepos(login, signal),
  });
}

export function useRepoQuery(fullName: string) {
  return useQuery({
    queryKey: githubKeys.repo(fullName),
    queryFn: ({ signal }) => getRepoByFullName(fullName, signal),
  });
}
