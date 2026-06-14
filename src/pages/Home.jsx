import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import Categories from "../components/sidebar/Categories";
import BestSeller from "../components/best seller/BestSeller";
import Footer from "../components/footer/Footer";
import { getPosts, selectItemsStatus } from "../redux/features/allItemsSlice";

export default function Homepage() {
  const dispatch = useDispatch();
  const status = useSelector(selectItemsStatus);
  useEffect(() => {
    if (status === "succeeded") return; 
    dispatch(getPosts());
  }, [dispatch, status]);

  return (
    <>
      <Categories />
      <BestSeller />
      <Footer />
    </>
  );
}
