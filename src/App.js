import React, { useEffect, useLayoutEffect, useRef } from "react";
import "./App.css";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

import Header from "./components/header/Header";

import Homepage from "./pages/Home";
import Product from "./pages/product/Product";
import ShoppingCart from "./pages/shopping cart/ShoppingCart";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import SingleCat from "./pages/singleCat/SingleCat";
import SavedPost from "./pages/savesPost/SavedPost";
import ControlPanel from "./pages/controlPanel/ControlPanel";
import Profile from "./pages/profile/Profile";
import SetData from "./pages/setData/SetData";
import LastStage from "./pages/lastStage/LastStage";
import OrderDetails from "./pages/orderDetails/OrderDetails";
import PassRecovery from "./pages/passwordRecovery/PassRecovery";
import UserDetails from "./pages/userDetails/UserDetails";
import Search from "./pages/search/Search";
import Administrator from "./pages/admin/Administrator";

import { isLoggedIn } from "./redux/features/userProfileSlice";
import { Route, Routes } from "react-router-dom";
import {
  getPosts,
  selectAllItems,
  selectItemsError,
  selectItemsStatus,
} from "./redux/features/allItemsSlice";
import { useDispatch } from "../node_modules/react-redux/es/exports";
import { selectIsAdmin } from "./redux/features/adminSlice";
import SessionManager from "./SessionManager";

function Wrapper({ children }) {
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return children;
}

function App() {
  const LoggedIn = useSelector(isLoggedIn);
  const dispatch = useDispatch();
  const posts = useSelector(selectAllItems);
  const status = useSelector(selectItemsStatus);
  const admin = useSelector(selectIsAdmin);

  // Load cached data immediately on app start
  useEffect(() => {
    if (!posts && status === "idle") {
      dispatch(getPosts());
    }
  }, [dispatch, posts, status]);

  // Background refresh logic
  useEffect(() => {
    const refreshInBackground = async () => {
      const lastFetch = localStorage.getItem("lastProductsFetch");
      const shouldRefresh = !lastFetch || Date.now() - lastFetch > 300000;

      if (shouldRefresh && posts) {
        // Only if we already have data
        await dispatch(getPosts());
        localStorage.setItem("lastProductsFetch", Date.now());
      }
    };

    refreshInBackground();

    const onFocus = () => refreshInBackground();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [dispatch, posts]);

  // Show loading only on first visit (no cache)
  if (!posts && status === "loading") {
    return "LoadingSpinner";
  }
  return (
    <Wrapper>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/product" element={<Product />} />
        <Route path="/shoppingList" element={<ShoppingCart />} />
        <Route path="/login" element={LoggedIn ? <Homepage /> : <Login />} />
        <Route
          path="/register"
          element={LoggedIn ? <Homepage /> : <Register />}
        />
        <Route
          path="/recovery"
          element={!LoggedIn ? <PassRecovery /> : <Homepage />}
        />
        <Route path="/singleCat" element={<SingleCat />} />
        <Route
          path="/saved"
          element={LoggedIn ? <SavedPost /> : <Homepage />}
        />
        <Route
          path="/controlPanel"
          element={
            admin ? (
              <SessionManager timeoutMinutes={30}>
                <ControlPanel />
              </SessionManager>
            ) : (
              <Administrator />
            )
          }
        />
        <Route
          path="/profile/:section"
          element={LoggedIn ? <Profile /> : <Login />}
        />
        <Route
          path="/setData"
          element={LoggedIn ? <SetData /> : <Homepage />}
        />
        <Route path="/lastStage" element={<LastStage />} />
        <Route
          path="/orderDetails"
          element={LoggedIn ? <OrderDetails /> : <Homepage />}
        />
        <Route path="/userDetails" element={<UserDetails />} />
        <Route path="/search" element={<Search />} />
        <Route path="/administratorLogin0108" element={<Administrator />} />
      </Routes>
    </Wrapper>
  );
}

export default App;
