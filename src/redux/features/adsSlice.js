import { createSlice, current, createAsyncThunk } from "@reduxjs/toolkit";
import img1 from "../../assest/images/ad1.png";
import img2 from "../../assest/images/ad2.jpg";
import img3 from "../../assest/images/ad3.jpg";
import img4 from "../../assest/images/ad4.png";
const initialState = {
  allAds: [
    { image: img1, link: "google.com" },
    { image: img2, link: "google.com" },
    { image: img3, link: "google.com" },
    { image: img4, link: "google.com" },
  ],
};
const ads = createSlice({
  name: "ads",
  initialState,
  reducers: {
    manageAds: (state, action) => {
      state.allAds = action.payload;
      console.log(action.payload);
    },
  },
});
export const allAds = (state) => state.ads.allAds;
export const {
  manageAds,
  /*add reducers here */
} = ads.actions;
export default ads.reducer;
