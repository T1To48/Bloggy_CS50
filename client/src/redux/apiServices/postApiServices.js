import { apiServices } from "./apiServices";
import { SORTING_OPTIONS } from "@/utils";

const { newest } = SORTING_OPTIONS;

const genUrl = (id) => `posts/${id}`;

export const postApiServices = apiServices.injectEndpoints({
  endpoints: (builder) => ({
    createPost: builder.mutation({
      query: (postInfo) => ({
        url: "posts",
        method: "POST",
        body: postInfo,
      }),
      invalidatesTags: [{ type: "Posts", id: "LIST" }],
    }),
    getPostsList: builder.query({
      query: (sortOption = newest) => `posts?sortby=${sortOption}`,
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: "Posts", id })),
              { type: "Posts", id: "LIST" },
            ]
          : [{ type: "Posts", id: "LIST" }],
    }),
    getUserPosts: builder.query({
      query: () => "posts/user-posts",
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: "Posts", id })),
              { type: "Posts", id: "LIST" },
            ]
          : [{ type: "Posts", id: "LIST" }],
    }),
    getPost: builder.query({
      query: (postId) => genUrl(postId),
      providesTags: (_, __, postId) => {
        return [{ type: "Posts", id: postId }];
      },
    }),
    editPost: builder.mutation({
      query: ({ postId, postInfo }) => ({
        url: genUrl(postId),
        method: "PUT",
        body: postInfo,
      }),
      invalidatesTags: (_, __, { postId }) => [
        { type: "Posts", id: postId },
        { type: "Posts", id: "LIST" },
      ],
    }),
    deletePost: builder.mutation({
      query: (postId) => ({
        url: genUrl(postId),
        method: "DELETE",
      }),
      invalidatesTags: (_, __, { postId }) => [
        { type: "Posts", id: postId },
        { type: "Posts", id: "LIST" },
      ],
    }),
    createComment: builder.mutation({
      query: ({ postId, comment }) => ({
        url: genUrl(postId),
        method: "POST",
        body: { comment_text: comment },
      }),
      invalidatesTags: (_, __, { postId }) => [{ type: "Posts", id: postId }],
    }),
  }),
});

export const {
  useCreatePostMutation,
  useGetPostsListQuery,
  useGetUserPostsQuery,
  useGetPostQuery,
  useEditPostMutation,
  useDeletePostMutation,
  useCreateCommentMutation,
} = postApiServices;
