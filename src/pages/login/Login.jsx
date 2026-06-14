import styles from "./login.module.css";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  allProfiles,
  getUsers,
  login,
  profileApiStatus,
} from "../../redux/features/userProfileSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [error, setError] = useState("");
  const [fetchError, setFetchError] = useState(false);

  const profiles = useSelector(allProfiles);
  const status = useSelector(profileApiStatus);

  // Fetch users on mount if needed
  useEffect(() => {
    if (status === "idle") {
      dispatch(getUsers());
    }
  }, [status, dispatch]);

  // Update loading state
  useEffect(() => {
    setLoading(status === "loading");
  }, [status]);

  // Handle login submission
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      // Validation
      if (!usernameInput.trim()) {
        setError("لطفا نام کاربری را وارد کنید");
        return;
      }
      if (!passwordInput.trim()) {
        setError("لطفا رمز عبور را وارد کنید");
        return;
      }

      setLoading(true);
      setError("");

      // Check if profiles are loaded
      if (!profiles || profiles.length === 0) {
        setError("در حال بارگذاری اطلاعات، لطفا چند لحظه دیگر تلاش کنید");
        setLoading(false);
        return;
      }

      // Find user
      const foundUser = profiles.find(
        (profile) => profile.user.username === usernameInput,
      );

      if (!foundUser) {
        setError("این نام کاربری ثبت نشده است");
        setLoading(false);
        return;
      }

      // Check password
      if (foundUser.user.password !== passwordInput) {
        setError("رمز عبور اشتباه است");
        setLoading(false);
        return;
      }

      // Login successful
      try {
        await dispatch(login({ profile: foundUser }))
        setUsernameInput("");
        setPasswordInput("");
        navigate("/");
      } catch (error) {
        console.error("Login failed:", error);
        setFetchError(true);
        setTimeout(() => setFetchError(false), 3000);
      } finally {
        setLoading(false);
      }
    },
    [usernameInput, passwordInput, profiles, dispatch, navigate],
  );

  // Reset form
  const handleReset = useCallback(() => {
    setUsernameInput("");
    setPasswordInput("");
    setError("");
  }, []);

  // Toggle password visibility
  const togglePasswordVisibility = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  return (
    <div className={styles.register}>
      {fetchError && (
        <div className={styles.fetchErr}>
          خطایی رخ داده است، لطفا مجددا تلاش کنید
        </div>
      )}

      <form className={styles.registerForm} onSubmit={handleSubmit}>
        <span className={styles.registerTitle}>ورود به حساب</span>

        <div className={styles.inputBox}>
          <div className={styles.input}>
            <input
              id="username"
              required
              value={usernameInput}
              className={styles.registerInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              type="text"
              autoComplete="username"
            />
            <label htmlFor="username" className={styles.label}>
              نام کاربری
            </label>
            <i className={`${styles.inputIcon} fa-solid fa-user-tie`}></i>
          </div>
        </div>

        <div className={styles.inputBox}>
          <div className={styles.input}>
            <input
              id="password"
              value={passwordInput}
              type={showPassword ? "text" : "password"}
              onChange={(e) => setPasswordInput(e.target.value)}
              required
              className={styles.registerInput}
              autoComplete="current-password"
            />
            <label htmlFor="password" className={styles.label}>
              رمز عبور
            </label>
            <i className={`${styles.inputIcon} fa-solid fa-key`}></i>
            <i
              onClick={togglePasswordVisibility}
              className={`${styles.peek} fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
            ></i>
          </div>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.ButtonRow}>
          <button
            className={styles.registerButton}
            disabled={loading}
            type="submit"
          >
            {loading ? "در حال ورود..." : "ورود"}
            <div
              className={loading ? styles.loadingOn : styles.loadingOff}
            ></div>
          </button>

          <button
            disabled={loading}
            type="button"
            onClick={handleReset}
            className={styles.reset}
          >
            <i
              id={styles.resetIcon}
              className="fa-solid fa-arrow-rotate-left"
            ></i>
          </button>
        </div>

        <div className={styles.ButtonRow2}>
          <Link className={styles.registerLoginButton} to="/register">
            ثبت نام
          </Link>
          <Link className={styles.registerLoginButton} to="/recovery">
            فراموشی رمز عبور
          </Link>
        </div>
      </form>
    </div>
  );
}
