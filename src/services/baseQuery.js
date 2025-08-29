import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../constants/api";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("accessToken");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

export const baseQueryWithReAuth = async (args, api, extraOptions) => {
  let results = await baseQuery(args, api, extraOptions);

  // if access token expired
  if (results.error && results.error.status === 401) {
    try {
      const refreshResult = await baseQuery(
        {
          url: "/refresh-token",
          method: "POST",
        },
        api,
        extraOptions
      );

      if(refreshResult.data) {
         localStorage.setItem("accessToken", refreshResult.data.accessToken);
        //  retry original query with new token
         results = await baseQuery(args, api, extraOptions);
      }
      else {
        // refresh token failed
        console.log('can not refresh token');
        
      }

    } catch (error) {
        console.log("error refreshing token", error);
        
    }
  }
  return results
};
