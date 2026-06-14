import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWrapper } from "../../fetchWrapper";
import { changePosts } from "./allItemsSlice";

const initialState = {
  allComments: null,
  status: "idle", // 'idle', 'loading', 'succeeded', 'failed'
  error: null,
};

export const getComments = createAsyncThunk(
  "allComments/getComments",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchWrapper.get(
        "http://localhost:8000/AllComments",
      );
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// POST new comment
export const postComment = createAsyncThunk(
  "allComments/postComments",
  async (newComment, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetchWrapper.post(
        "http://localhost:8000/AllComments",
        newComment,
      );
      const data = await response.json();
      dispatch(getComments());
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// DELETE comment
export const deleteComments = createAsyncThunk(
  "allComments/deleteComments",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await fetchWrapper.delete(`http://localhost:8000/AllComments/${id}`);
      dispatch(getComments());
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// PUT update comment
export const manageComments = createAsyncThunk(
  "allComments/manageComments",
  async ({ id, updatedData }, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetchWrapper.put(
        `http://localhost:8000/AllComments/${id}`,
        updatedData,
      );
      const data = await response.json();
      dispatch(getComments());
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
// NEW: Toggle Like / Dislike this is for backend
/*export const toggleReaction = createAsyncThunk(
  "allComments/toggleReaction",
  async ({ commentId, user, type }, { dispatch, rejectWithValue }) => {
    try {
      // You can either:
      // 1. Send only the change (better) → backend handles logic
      // 2. Send full updated comment (as you're doing now)

      const response = await fetchWrapper.put(
        `http://localhost:8000/AllComments/${commentId}`,
        { type, user }   // Let backend handle the logic if possible
      );

      const data = await response.json();
      dispatch(getComments()); // Refresh full list
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);*/

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    /* toggleReactionOptimistic: (state, action) => {
      const { commentId, user, type } = action.payload;

      if (!state.allComments) return;

      state.allComments = state.allComments.map((post) => ({
        ...post,
        comments: post.comments?.map((comment) => {
          if (comment.id !== commentId) return comment;

          let liked = [...(comment.liked || [])];
          let disliked = [...(comment.disliked || [])];

          if (type === "like") {
            if (liked.includes(user)) {
              liked = liked.filter((u) => u !== user);
            } else {
              liked.push(user);
              disliked = disliked.filter((u) => u !== user);
            }
          } else if (type === "dislike") {
            if (disliked.includes(user)) {
              disliked = disliked.filter((u) => u !== user);
            } else {
              disliked.push(user);
              liked = liked.filter((u) => u !== user);
            }
          }

          return { ...comment, liked, disliked };
        })
      }));
    },*/
    // ... your other reducers (addComment, removeComment, etc.)
  },
  extraReducers: (builder) => {
    builder
      .addCase(getComments.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getComments.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.allComments = action.payload;
        state.error = null;
      })
      .addCase(getComments.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
        state.allComments = null;
      })

      .addCase(postComment.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(postComment.fulfilled, (state, action) => {
        state.status = "succeeded";
      })
      .addCase(postComment.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(deleteComments.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(deleteComments.fulfilled, (state, action) => {
        state.status = "succeeded";
      })
      .addCase(deleteComments.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(manageComments.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(manageComments.fulfilled, (state, action) => {
        state.status = "succeeded";
      })
      .addCase(manageComments.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

// Selectors
export const allComments = (state) => state.comments.allComments;
export const commentsStatus = (state) => state.comments.status;
export const commentsError = (state) => state.comments.error;

// Actions
export const { manageReaction, addComment, removeComment } =
  commentsSlice.actions;

export default commentsSlice.reducer;
