import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWrapper } from "../../fetchWrapper";

const initialState = {
  allItems: localStorage.getItem("allItems")
    ? JSON.parse(localStorage.getItem("allItems"))
    : null,
  status: "idle",
  error: null,
  lastFetched: localStorage.getItem("lastFetched") || null,
};

// GET all items
export const getPosts = createAsyncThunk(
  "allItems/getPosts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchWrapper.get("http://localhost:8000/AllItems");
      const data = await response.json();

      // Update cache
      localStorage.setItem("allItems", JSON.stringify(data));
      localStorage.setItem("lastFetched", Date.now());

      return data;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch posts");
    }
  },
);

// POST new item
export const uploadPosts = createAsyncThunk(
  "allItems/uploadPosts",
  async (newPost, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetchWrapper.post(
        "http://localhost:8000/AllItems",
        newPost,
      );
      const data = await response.json();
      dispatch(getPosts());
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// PUT update item
export const changePosts = createAsyncThunk(
  "allItems/changePosts",
  async ({ id, updatedData }, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetchWrapper.put(
        `http://localhost:8000/AllItems/${id}`,
        updatedData,
      );
      const data = await response.json();
      dispatch(getPosts());
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// DELETE item
export const deletePosts = createAsyncThunk(
  "allItems/deletePosts",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await fetchWrapper.delete(`http://localhost:8000/AllItems/${id}`);
      dispatch(getPosts());
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const allItemsSlice = createSlice({
  name: "allItems",
  initialState,
  reducers: {
    addToSaved: (state, action) => {
      const itemId = action.payload;
      if (state.allItems) {
        state.allItems = state.allItems.map((item) => {
          if (item.colors?.[0]?.id === itemId) {
            return { ...item, saved: true };
          }
          return item;
        });
      }
    },
    removeFromSaved: (state, action) => {
      const itemId = action.payload;
      if (state.allItems) {
        state.allItems = state.allItems.map((item) => {
          if (item.colors?.[0]?.id === itemId) {
            return { ...item, saved: false };
          }
          return item;
        });
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Posts
      .addCase(getPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.allItems = action.payload || [];
        state.error = null;
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
        state.allItems = [];
      })
      // Upload Post
      .addCase(uploadPosts.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(uploadPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
      })
      .addCase(uploadPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // Change Post
      .addCase(changePosts.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(changePosts.fulfilled, (state, action) => {
        state.status = "succeeded";
      })
      .addCase(changePosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // Delete Post
      .addCase(deletePosts.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(deletePosts.fulfilled, (state, action) => {
        state.status = "succeeded";
      })
      .addCase(deletePosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { addToSaved, removeFromSaved } = allItemsSlice.actions;

export const selectAllItems = (state) => state.allItems.allItems;
export const selectItemsStatus = (state) => state.allItems.status;
export const selectItemsError = (state) => state.allItems.error;

export default allItemsSlice.reducer;
