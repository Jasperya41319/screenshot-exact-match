import { queryOptions, useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

export const AUTH_USER_QUERY_KEY = ["auth-user"] as const;

const authUserQueryOptions = queryOptions({
  queryKey: AUTH_USER_QUERY_KEY,
  queryFn: async () => {
    const { data } = await supabase.auth.getSession();
    return data.session?.user ?? null;
  },
  staleTime: Infinity,
});

/** The signed-in user for display on public pages; undefined until the browser has checked. */
export function useAuthUser() {
  return useQuery(authUserQueryOptions).data;
}
