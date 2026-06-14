import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:8000/" }),
  tagTypes: ["Post", "PostList"], // Separate tags for list vs individual posts

  endpoints: (builder) => ({
    // Get all posts (list)
    getPosts: builder.query({
      query: () => "AllItems",
      providesTags: (result = []) => [
        "PostList", // Tag for the entire list
        ...result.map(({ id }) => ({ type: "Post", id })), // Individual post tags
      ],
    }),

    // Get single post by ID
    getPostById: builder.query({
      query: (id) => `AllItems/${id}`,
      providesTags: (result, error, id) => [{ type: "Post", id }],
    }),

    // Add new post
    addPost: builder.mutation({
      query: (newPost) => ({
        url: "AllItems",
        method: "POST",
        body: newPost,
      }),
      invalidatesTags: ["PostList"], // Only refetch the list, not individual posts
    }),

    // Update post
    updatePost: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `AllItems/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Post", id }, // Invalidate this specific post
        "PostList", // Also invalidate the list
      ],
    }),

    // Delete post
    deletePost: builder.mutation({
      query: (id) => ({
        url: `AllItems/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Post", id }, // Invalidate the deleted post
        "PostList", // Invalidate the list
      ],
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = apiSlice;
