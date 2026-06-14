import styles from "./register.module.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

import {
  addUsers,
  allProfiles,
  getUsers,
  login,
  profileApiStatus,
} from "../../redux/features/userProfileSlice";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [passVisibility, setPassVisibility] = useState({
    pass: false,
    passR: false,
  });
  const [loading, setLoading] = useState(false);
  const [fetchErr, setFetchErr] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const refUser = useRef(null);
  const refEmail = useRef(null);
  const refPass = useRef(null);
  const refPassR = useRef(null);

  const status = useSelector(profileApiStatus);
  const profiles = useSelector(allProfiles);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (status === "idle") dispatch(getUsers());
  }, [status, dispatch]);

  useEffect(() => {
    setUsers(profiles || []);
  }, [profiles]);

  const validOptions = Yup.object().shape({
    username: Yup.string()
      .required("نام کاربری خود را وارد کنید")
      .min(4, "نام کاربری باید حداقل ۴ حرف باشد")
      .test("userCheck", "این نام کاربری قبلا استفاده شده", (value) =>
        !value || users.length === 0
          ? true
          : !users.some((p) => p.user?.username === value),
      ),
    email: Yup.string()
      .required("ایمیل خود را وارد کنید")
      .email("لطفا یک ایمیل معتبر وارد کنید")
      .test("emailCheck", "این ایمیل قبلا استفاده شده", (value) =>
        !value || users.length === 0
          ? true
          : !users.some((p) => p.user?.email === value),
      ),
    password: Yup.string()
      .required("رمز عبور را وارد کنید")
      .min(10, "رمز عبور باید بین ۱۰ تا ۱۶ حرف باشد")
      .max(16, "رمز عبور باید بین ۱۰ تا ۱۶ حرف باشد")
      .matches(
        /^(?=.*[A-Z])/,
        "رمز عبور باید شامل حداقل یک حرف بزرگ لاتین باشد",
      )
      .matches(
        /^(?=.*[a-z])/,
        "رمز عبور باید شامل حداقل یک حرف کوچک لاتین باشد",
      )
      .matches(/^(?=.*[0-9])/, "رمز عبور باید شامل حداقل یک عدد باشد")
      .matches(
        /^(?=.*[~`!@#$%^&*()--+={}\[\]|\\:;"'<>,.?/_₹])/,
        "رمز عبور باید شامل حداقل یه نماد خاص باشد",
      ),
    confirmPassword: Yup.string()
      .required("تایید رمز عبور را وارد کنید")
      .oneOf([Yup.ref("password")], "باید با رمز عبور یکسان باشد"),
  });

  const { register, handleSubmit, reset, formState, trigger, watch } = useForm({
    resolver: yupResolver(validOptions),
    mode: !isSubmitted ? "onSubmit" : "onChange",
  });

  const { errors } = formState;
  const watchedValues = watch();
  const applyStyling = () => {
    console.log(errors);
    refUser.current.className = `${styles.check} ${errors.username ? styles.invalid : styles.valid}`;
    refEmail.current.className = `${styles.check} ${errors.email ? styles.invalid : styles.valid}`;
    refPass.current.className = `${styles.check} ${errors.password ? styles.invalid : styles.valid}`;
    refPassR.current.className = `${styles.check} ${errors.confirmPassword ? styles.invalid : styles.valid}`;
  };
  useEffect(() => {
    if (isSubmitted) {
      // Re-apply styling on every input change after first submit
      console.log(watchedValues);
      applyStyling(watchedValues);
    }
  }, [watchedValues, isSubmitted]);

  const onInvalidSubmit = (errors) => {
    console.log("Form has errors:", errors);
    setIsSubmitted(true);
  };

  // This runs on EVERY submit attempt (valid)
  const onSubmitAttempt = async (data) => {
    console.log("function triggerd");
    setIsSubmitted(true);
    setLoading(true);

    // Check if there are validation errors
    const isValid = await trigger(); // Returns true/false

    // Only proceed with API call if form is valid
    if (!isValid) {
      setLoading(false);
      return; // Stop here if validation fails
    }

    // Only reaches here if form is valid
    const userData = {
      user: {
        username: data.username,
        password: data.password,
        email: data.email,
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
    };

    try {
      await dispatch(addUsers(userData)).unwrap();
      await dispatch(login(userData));
      reset();
      navigate("/");
    } catch (error) {
      console.error("Registration failed:", error);
      setFetchErr(true);
      setTimeout(() => setFetchErr(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.register}>
      {fetchErr && (
        <div className={styles.fetchErr}>
          خطایی رخ داده است، لطفا مجددا تلاش کنید
        </div>
      )}

      <form
        className={styles.registerForm}
        onSubmit={handleSubmit(
          (data) => onSubmitAttempt(data), // Runs on SUCCESS only
          (errors) => onInvalidSubmit(errors), // Runs on FAILURE only
        )}
      >
        <span className={styles.registerTitle}>ثبت نام</span>

        {/* Username */}
        <div className={styles.inputBox}>
          <div className={styles.input}>
            <input
              id="user"
              className={styles.registerInput}
              {...register("username")}
            />
            <label htmlFor="user" className={styles.label}>
              نام کاربری
            </label>
            <i className={`${styles.inputIcon} fa-solid fa-user-tie`}></i>
            <div className={styles.check} ref={refUser}></div>
          </div>
          <div className={styles.err}>{errors.username?.message}</div>
        </div>

        {/* Email */}
        <div className={styles.inputBox}>
          <div className={styles.input}>
            <input
              id="email"
              className={styles.registerInput}
              {...register("email")}
            />
            <label htmlFor="email" className={styles.label}>
              ایمیل
            </label>
            <i className={`${styles.inputIcon} fa-solid fa-envelope`}></i>
            <div className={styles.check} ref={refEmail}></div>
          </div>
          <div className={styles.err}>{errors.email?.message}</div>
        </div>

        {/* Password */}
        <div className={styles.inputBox}>
          <div className={styles.input}>
            <input
              id="pass"
              type={passVisibility.pass ? "text" : "password"}
              className={styles.registerInput}
              {...register("password")}
            />
            <label htmlFor="pass" className={styles.label}>
              گذرواژه
            </label>
            <i className={`${styles.inputIcon} fa-solid fa-key`}></i>
            <i
              onClick={() =>
                setPassVisibility((p) => ({ ...p, pass: !p.pass }))
              }
              className={
                !passVisibility.pass
                  ? `${styles.peek} fa-solid fa-eye`
                  : `${styles.peek} fa-solid fa-eye-slash`
              }
            ></i>
            <div className={styles.check} ref={refPass}></div>
          </div>
          <div className={styles.err}>{errors.password?.message}</div>
        </div>

        {/* Confirm Password */}
        <div className={styles.inputBox}>
          <div className={styles.input}>
            <input
              id="Rpass"
              type={passVisibility.passR ? "text" : "password"}
              className={styles.registerInput}
              {...register("confirmPassword")}
            />
            <label htmlFor="Rpass" className={styles.label}>
              تایید گذرواژه
            </label>
            <i className={`${styles.inputIcon} fa-solid fa-key`}></i>
            <i
              onClick={() =>
                setPassVisibility((p) => ({ ...p, passR: !p.passR }))
              }
              className={
                !passVisibility.passR
                  ? `${styles.peek} fa-solid fa-eye`
                  : `${styles.peek} fa-solid fa-eye-slash`
              }
            ></i>
            <div className={styles.check} ref={refPassR}></div>
          </div>
          <div className={styles.err}>{errors.confirmPassword?.message}</div>
        </div>

        <div className={styles.ButtonRow}>
          <button
            className={styles.registerButton}
            disabled={loading}
            type="submit"
          >
            {loading ? "در حال بارگذاری" : "ثبت نام"}
          </button>

          <button
            type="button"
            onClick={() => {
              reset();
              setIsSubmitted(false);
              setFetchErr(false);
              refUser.current.className = styles.check;
              refEmail.current.className = styles.check;
              refPass.current.className = styles.check;
              refPassR.current.className = styles.check;
            }}
            className={styles.reset}
            disabled={loading}
          >
            <i
              id={styles.resetIcon}
              className="fa-solid fa-arrow-rotate-left"
            ></i>
          </button>
        </div>

        <div className={styles.ButtonRow2}>
          <Link className={styles.registerLoginButton} to="/login">
            ورود
          </Link>
        </div>
      </form>
    </div>
  );
}
