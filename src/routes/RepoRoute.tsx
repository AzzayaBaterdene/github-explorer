import { useParams } from "react-router";
import { NotFound } from "./NotFound";
import { RepoPage } from "../components/RepoPage";


export function RepoRoute() {
  const { owner, repo } = useParams();
  if (!owner || !repo) return <NotFound />;
  return <RepoPage key={`${owner}/${repo}`} owner={owner} repo={repo} />;
}
