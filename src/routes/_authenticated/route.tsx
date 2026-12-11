import type { User } from "@supabase/supabase-js";
import { Outlet, redirect, useRouteLoaderData } from "react-router";

import { supabase } from "@/integrations/supabase/client";

export const AUTHENTICATED_ROUTE_ID = "authenticated";

// Everything under this layout is for signed-in users. The session lives in the
// browser, so this gate runs client-side before the page renders.
export async function authenticatedLoader(): Promise<{ user: User }> {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw redirect("/auth");
  return { user: data.user };
}

/** The signed-in user, from the authenticated layout's loader. */
export function useAuthenticatedUser(): User {
  const data = useRouteLoaderData(AUTHENTICATED_ROUTE_ID) as
    Awaited<ReturnType<typeof authenticatedLoader>> | undefined;
  if (!data) throw new Error("useAuthenticatedUser must be used under the authenticated layout");
  return data.user;
}

export function AuthenticatedLayout() {
  return <Outlet />;
}
