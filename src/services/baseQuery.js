import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:8000/api/v1/auth",
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("accessToken");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

export const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // If access token expired (401)
  if (result.error && result.error.status === 401) {
    try {
      // call refresh token endpoint
      const refreshResult = await baseQuery(
        { url: "/refresh-token", method: "POST" },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        // store new access token
        localStorage.setItem("accessToken", refreshResult.data.accessToken);

        // retry original query with new token
        result = await baseQuery(args, api, extraOptions);
      } else {
        // refresh failed
        console.log("Cannot refresh token, redirect to login or handle error");
      }
    } catch (err) {
      console.log("Error refreshing token", err);
    }
  }

  return result;
};
