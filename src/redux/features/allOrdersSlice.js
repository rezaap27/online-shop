import { createSlice, current, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWrapper } from "../../fetchWrapper";

const initialState = {
  allOrders: [],
  status: "idle",
  error: null,
};

// GET all orders
export const getOrders = createAsyncThunk(
  "allOrders/getOrders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchWrapper.get(
        "http://localhost:8000/AllOrders",
      );
      const data = await response.json();

      return data;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch posts");
    }
  },
);
// POST new order
export const addOrder = createAsyncThunk(
  "allOrders/addOrder",
  async (newOrder, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetchWrapper.post(
        "http://localhost:8000/AllOrders",
        newOrder,
      );
      const data = await response.json();
      dispatch(getOrders());
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
// PUT update order
export const updateOrder = createAsyncThunk(
  "allOrders/updateOrder",
  async ({ id, updatedData }, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetchWrapper.put(
        `http://localhost:8000/AllOrders/${id}`,
        updatedData,
      );
      const data = await response.json();
      dispatch(getOrders());
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const allOrders = createSlice({
  name: "allOrders",
  initialState,
  reducers: {
    addNewOrder: (state, action) => {
      state.orders.push({
        userDetails: action.payload.details,
        username: action.payload.username,
        order: action.payload.order,
        purchusDate: new Date().getTime(),
        postWith: "",
        orderState: { postTrackingCode: "", state: "در انتظار بررسی" },
        orderNumber: "10000" + state.orders.length,
      });
      console.log(current(state));
    },
    manageOrder: (state, action) => {
      state.orders.map((order) => {
        if (order.orderNumber == action.payload.orderNumber) {
          order.orderState = action.payload.orderState;
        }
      });
    },
  },
  extraReducers: (builder) => {
    builder
      // Get orders
      .addCase(getOrders.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getOrders.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.allOrders = action.payload || [];
        state.error = null;
      })
      .addCase(getOrders.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
        state.allOrders = [];
      })
      // add order
      .addCase(addOrder.fulfilled, (state, action) => {
      
      })
      .addCase(addOrder.rejected, (state, action) => {
      
      })
      // Change user order
      .addCase(updateOrder.fulfilled, (state, action) => {
       
      })
      .addCase(updateOrder.rejected, (state, action) => {
       
      });
  },
});
export const selectOrders = (state) => state.allOrders.allOrders;
export const ordersStatus = (state) => state.allOrders.status;


export const {
  addNewOrder,
  manageOrder,
  /*add reducers here */
} = allOrders.actions;
export default allOrders.reducer;
