import { createBrowserRouter, type RouteObject } from "react-router";

import { ErrorComponent, NotFoundComponent, RootLayout } from "./routes/__root";
import { AppHome } from "./routes/_authenticated/app";
import {
  AUTHENTICATED_ROUTE_ID,
  AuthenticatedLayout,
  authenticatedLoader,
} from "./routes/_authenticated/route";
import { SignInPage } from "./routes/auth";
import { Index } from "./routes/index";
import { SignUpPage } from "./routes/signup";

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <ErrorComponent />,
    children: [
      { path: "/", element: <Index /> },
      { path: "/auth", element: <SignInPage /> },
      { path: "/signup", element: <SignUpPage /> },
      {
        // Everything under this layout is for signed-in users.
        id: AUTHENTICATED_ROUTE_ID,
        loader: authenticatedLoader,
        element: <AuthenticatedLayout />,
        // Render nothing while the browser checks the session, as before.
        hydrateFallbackElement: null,
        children: [{ path: "/app", element: <AppHome /> }],
      },
      { path: "*", element: <NotFoundComponent /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
