import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Link, Outlet, ScrollRestoration, useRevalidator, useRouteError } from "react-router";

import { supabase } from "@/integrations/supabase/client";
import { AUTH_USER_QUERY_KEY } from "@/hooks/useAuthUser";
import { reportLovableError } from "../lib/lovable-error-reporting";

// The site-wide title, description and fonts live in index.html; each page sets
// its own title and meta tags with usePageMeta.

export function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ErrorComponent() {
  const error = useRouteError();
  console.error(error);
  const revalidator = useRevalidator();
  useEffect(() => {
    reportLovableError(error, { boundary: "root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              void revalidator.revalidate();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export function RootLayout() {
  const queryClient = useQueryClient();
  const { revalidate } = useRevalidator();

  // The single auth listener: keeps pages and the header in step with the session.
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event === "SIGNED_OUT") {
        queryClient.setQueryData(AUTH_USER_QUERY_KEY, null);
      } else {
        void queryClient.invalidateQueries();
      }
      // Re-runs route loaders, so the signed-in gate sees the new session.
      void revalidate();
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, revalidate]);

  return (
    <>
      <ScrollRestoration />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </>
  );
}
