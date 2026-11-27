import { useParams } from "react-router";
import { NotFound } from "./NotFound";
import { UserPage } from "../components/UserPage";

export function UserRoute() {
  const { login } = useParams();
  if (!login) return <NotFound />;
  return <UserPage key={login} login={login} />;
}
