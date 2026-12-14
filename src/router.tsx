import { createBrowserRouter } from "react-router";
import RootLayout from "./routes/RootLayout";
import { NotFound } from "./routes/NotFound";
import { RootError } from "./routes/RootError";
import { UserRoute } from "./routes/UserRoute";
import { HomePage } from "./components/HomePage";
import { RepoRoute } from "./routes/RepoRoute";
import { FavouritesPage } from "./components/FavouritesPage";

// Setting up React Router in data mode, the mode this plan uses.
export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RootError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "users/:login", element: <UserRoute /> },
      { path: "repos/:owner/:repo", element: <RepoRoute /> },
      { path: "favourites", element: <FavouritesPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
