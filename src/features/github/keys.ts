// "user", "repos" and "repo" are labels you chose that name what kind of data sits at that address.
// The whole array is the address; read it like a folder path: which API, which kind, which one

export const githubKeys = {
  all: ["github"] as const,
  user: (login: string) => [...githubKeys.all, "user", login] as const,
  repos: (login: string, page: number) =>
    [...githubKeys.all, "repos", login, { page }] as const,
  repo: (fullName: string) => [...githubKeys.all, "repo", fullName] as const,
  languages: (fullName: string) => [...githubKeys.all, "languages", fullName] as const
};
