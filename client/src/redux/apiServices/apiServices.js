import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://192.168.1.95:5005",
  credentials: "include",
});

export const apiServices = createApi({
  reducerPath: "apiServices",
  baseQuery: baseQuery,
  tagTypes: ["Posts"],
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (registerInfo) => ({
        url: "user/register",
        method: "POST",
        body: registerInfo,
      }),
    }),
    loginUser: builder.mutation({
      query: (loginInfo) => ({
        url: "user/login",
        method: "POST",
        body: loginInfo,
      }),
    }),
    isLoggedIn: builder.query({
      query: () => "user/check-auth",
    }),
    logoutUser: builder.mutation({
      query: () => ({
        url: "user/logout",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useIsLoggedInQuery,
  useLogoutUserMutation,
} = apiServices;
