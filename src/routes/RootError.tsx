import { Link, useRouteError } from "react-router";

export function RootError() {
  const error = useRouteError();
  const message = error instanceof Error ? error.message : "Unknown error";
  return (
    <>
      <h1 role="alert">Something went wrong:</h1>
      <p className="text-muted">{message}</p>
      <a href="/">Back to Home page</a>
    </>
  );
}
