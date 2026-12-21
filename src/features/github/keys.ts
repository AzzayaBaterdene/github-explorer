// "user", "repos" and "repo" are labels you chose that name what kind of data sits at that address.
// The whole array is the address; read it like a folder path: which API, which kind, which one

export const githubKeys = {
  all: ["github"] as const,
  user: (login: string) => [...githubKeys.all, "user", login] as const,
  repos: (login: string) => [...githubKeys.all, "repos", login] as const,
  repo: (fullName: string) => [...githubKeys.all, "repo", fullName] as const,
};
