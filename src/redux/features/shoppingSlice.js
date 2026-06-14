import { createSlice, current, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};
const shoppingSlice = createSlice({
  name: "shoppingList",
  initialState,
  reducers: {
    addToShoppingList: (state, action) => {
      const itemInCart = state.cart.find(
        (item) => item.id === action.payload.id,
      );
      if (itemInCart) {
        itemInCart.count += action.payload.count;
      } else {
        state.cart.push({ ...action.payload });
      }
      console.log(current(state));
    },
    IncreaseQuantity: (state, action) => {
      const itemInCart = state.cart.find((item) => item.id === action.payload);
      if (itemInCart.inventory > itemInCart.count) {
        itemInCart.count += 1;
      } else {
        alert("موجودی کافی نداریم");
      }

      console.log(current(state));
    },
    DecreaseQuantity: (state, action) => {
      const itemInCart = state.cart.find((item) => item.id === action.payload);
      itemInCart.count -= 1;
      const filteredData = state.cart.filter((item) => item.count > 0);
      state.cart = filteredData;
      console.log(current(state));
    },
    emptyCart: (state, action) => {
      state.cart = [];
    },
  },
});
export const items = (state) => state.shoppingList.cart;
export const {
  addToShoppingList,
  IncreaseQuantity,
  DecreaseQuantity,
  emptyCart,
} = shoppingSlice.actions;
export default shoppingSlice.reducer;
