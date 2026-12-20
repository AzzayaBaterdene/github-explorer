import { useQuery } from "@tanstack/react-query";
import { githubKeys } from "../github/keys";
import { getUser } from "../../lib/github";

export function useUser(login: string) {
  return useQuery({
    queryKey: githubKeys.user(login),
    queryFn: ({ signal }) => getUser(login, signal),
  });
}
``;
