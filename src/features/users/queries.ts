import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { githubKeys } from "../github/keys";
import {
  getLanguages,
  getRepoByFullName,
  getRepos,
  getUser,
} from "../../lib/github";

export function useUserQuery(login: string) {
  return useQuery({
    queryKey: githubKeys.user(login),
    queryFn: ({ signal }) => getUser(login, signal),
  });
}

export function useReposQuery(login: string, page: number) {
  return useQuery({
    queryKey: githubKeys.repos(login, page),
    queryFn: ({ signal }) => getRepos(login, page, signal),
    placeholderData: keepPreviousData,
  });
}

export function useRepoQuery(fullName: string) {
  return useQuery({
    queryKey: githubKeys.repo(fullName),
    queryFn: ({ signal }) => getRepoByFullName(fullName, signal),
  });
}

export function useLanguagesQuery(fullName: string) {
  return useQuery({
    queryKey: githubKeys.languages(fullName),
    queryFn: ({ signal }) => getLanguages(fullName, signal),
  });
}
