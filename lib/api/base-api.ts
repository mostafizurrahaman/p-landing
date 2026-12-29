import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { isSealed, open } from "@/lib/payload";

const rawBaseQuery = fetchBaseQuery({ baseUrl: "/api" });

const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extra,
) => {
  const result = await rawBaseQuery(args, api, extra);
  const url = typeof args === "string" ? args : args.url;
  // the proxy already tried to refresh, so a 401 here means the session is over
  if (result.error?.status === 401 && !url.startsWith("/auth/")) {
    const next = encodeURIComponent(window.location.pathname);
    window.location.assign(`/login?next=${next}`);
  }
  if (result.error) {
    if (!isSealed(result.error.data)) return result;
    return { error: { ...result.error, data: await open(result.error.data) } as FetchBaseQueryError, meta: result.meta };
  }
  return isSealed(result.data) ? { data: await open(result.data), meta: result.meta } : result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Attempt", "Bookmark"],
  endpoints: () => ({}),
});
