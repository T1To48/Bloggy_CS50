import {
  useRegisterUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  useIsLoggedInQuery,
} from "./apiServices/apiServices";

export {
  useRegisterUserMutation,
  useLoginUserMutation,
  useLogoutUserMutation,
  useIsLoggedInQuery,
};

import {
  useCreatePostMutation,
  useGetPostsListQuery,
  useGetUserPostsQuery,
  useGetPostQuery,
  useEditPostMutation,
  useDeletePostMutation,
  useCreateCommentMutation,
} from "./apiServices/postApiServices";

export {
  useCreatePostMutation,
  useGetPostsListQuery,
  useGetUserPostsQuery,
  useGetPostQuery,
  useEditPostMutation,
  useDeletePostMutation,
  useCreateCommentMutation,
};

import {
  isUserLoggedIn,
  toggleMobileMode,
  toggleHamburgerMenu,
  isLoggedInState,
  isMobileState,
  isHamburgerMenuOpenState,
} from "./stateManager/interface.slice";

export {
  isUserLoggedIn,
  toggleMobileMode,
  toggleHamburgerMenu,
  isLoggedInState,
  isMobileState,
  isHamburgerMenuOpenState,
};
