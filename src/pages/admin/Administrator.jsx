// Administrator.js
import React, { useState, useEffect } from "react";
import style from "./administrator.module.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  adminLogin,
  clearError,
  selectIsAdmin,
  selectAdminLoading,
  selectAdminError,
} from "../../redux/features/adminSlice";

export default function Administrator() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isAdmin = useSelector(selectIsAdmin);
  const loading = useSelector(selectAdminLoading);
  const error = useSelector(selectAdminError);


  useEffect(() => {

    const token = localStorage.getItem("adminToken");
    if (token || isAdmin) {
      navigate("/controlPanel");
    }
  }, [isAdmin, navigate]);

  useEffect(() => {
    if (isAdmin) {
      navigate("/controlPanel");
    }
  }, [isAdmin, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    if (!username || !password) {
      dispatch(clearError());
      // You could set a local error here
      return;
    }

    try {
      await dispatch(adminLogin({ username, password })).unwrap();
      // Navigation happens in useEffect when isAdmin becomes true
    } catch (error) {
      // Error is handled by Redux state
      console.error("Login failed:", error);
    }
  };

  return (
    <div className={style.adminForm}>
      <form onSubmit={handleSubmit}>
        {error && (
          <div className={style.error}>
            {error === "Invalid credentials"
              ? "نام کاربری یا رمز عبور اشتباه است"
              : "مشکلی پیش آمده، دوباره امتحان کنید"}
          </div>
        )}

        <label htmlFor="username">
          Username
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className={style.formInput}
            type="text"
            disabled={loading}
          />
        </label>

        <label htmlFor="password">
          Password
          <input
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={style.formInput}
            type="password"
            disabled={loading}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "در حال ورود..." : "login"}
        </button>
      </form>
    </div>
  );
}
