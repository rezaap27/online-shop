import { createSlice, current, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWrapper } from "../../fetchWrapper";

const initialState = {
  profile: {
    user: {
      username: "",
      password: "",
      email: "",
    },
    details: {
      firstName: "",
      lastName: "",
      address: "",
      postalCode: "",
      state: "",
      city: "",
      phoneNumber: "",
    },
    savedPosts: [],
  },
  allUsers: [],
  loggedIn: false,
  status: "idle",
  error: null,
};

// GET all users
export const getUsers = createAsyncThunk(
  "allUsers/getUsers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchWrapper.get(
        "http://localhost:8000/AllProfiles",
      );
      const data = await response.json();

      return data;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch posts");
    }
  },
);

// POST new user
export const addUsers = createAsyncThunk(
  "allUsers/uploadPosts",
  async (newUser, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetchWrapper.post(
        "http://localhost:8000/AllProfiles",
        newUser,
      );
      const data = await response.json();
      dispatch(getUsers());
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// PUT update user
export const changeUsers = createAsyncThunk(
  "allUsers/changeUsers",
  async ({ id, updatedData }, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetchWrapper.put(
        `http://localhost:8000/AllProfiles/${id}`,
        updatedData,
      );
      const data = await response.json();
      dispatch(getUsers());
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// DELETE user
export const deleteUsers = createAsyncThunk(
  "allUsers/deleteUsers",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      await fetchWrapper.delete(`http://localhost:8000/AllProfiles/${id}`);
      dispatch(getUsers());
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const userProfile = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    login: (state, action) => {
      state.profile = action.payload.profile;
      state.loggedIn = true;
    },
    logout: (state) => {
      state.profile = {
        user: { username: "", password: "", email: "" },
        details: {
          firstName: "",
          lastName: "",
          address: "",
          postalCode: "",
          state: "",
          city: "",
          phoneNumber: "",
        },
        savedPosts: [],
      };
      state.loggedIn = false;
    },
    updateProfile: (state, action) => {
      state.profile = action.payload;
      console.log(action.payload);
    },
    setUserState: (state, action) => {
      state.loggedIn = !state.loggedIn;
    },
    manageSavedPosts: (state, action) => {
      if (!state.profile.savedPosts.includes(action.payload)) {
        state.profile.savedPosts.push(action.payload);
      } else {
        let newSP = [];
        state.profile.savedPosts.filter((id) => {
          if (id !== action.payload) {
            newSP.push(id);
          }
        });
        state.profile.savedPosts = newSP;
      }
      console.log(current(state.profile));
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Posts
      .addCase(getUsers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.allUsers = action.payload || [];
        state.profile = action.payload.find(
          (user) => user.user.username === state.profile.user.username,
        );
        state.error = null;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
        state.allUsers = [];
      })
      // add user
      .addCase(addUsers.fulfilled, (state, action) => {
        console.log("user signed up:", action.payload);
      })
      .addCase(addUsers.rejected, (state, action) => {
        console.error("sign up failed:", action.payload);
      })
      // Change user data
      .addCase(changeUsers.fulfilled, (state, action) => {
        console.log("user data updated successfully:", action.payload);
      })
      .addCase(changeUsers.rejected, (state, action) => {
        console.error("Update failed:", action.payload);
      })
      // Delete Post
      .addCase(deleteUsers.fulfilled, (state, action) => {
        console.log("user removed successfully:", action.payload);
      })
      .addCase(deleteUsers.rejected, (state, action) => {
        console.error("Delete failed:", action.payload);
      });
  },
});

export const isLoggedIn = (state) => state.userProfile.loggedIn;
export const currentUser = (state) => state.userProfile.profile;
export const savedPosts = (state) => state.userProfile.profile.savedPosts;
export const username = (state) => state.userProfile.profile.user.username;
export const allProfiles = (state) => state.userProfile.allUsers;
export const profileApiStatus = (state) => state.userProfile.status;
export const profileApiError = (state) => state.userProfile.error;

export const {
  setUserState,
  manageSavedPosts,
  addUser,
  login,
  logout,
  changeDetails,
  updateProfile,
  /*add reducers here */
} = userProfile.actions;
export default userProfile.reducer;
