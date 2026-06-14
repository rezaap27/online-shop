import styles from "./passRecovery.module.css";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import React from "react";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

import { fetchWrapper } from "../../fetchWrapper";
export default function Register() {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false);
  const [loading, setLoading] = useState(false);
  const refUser = useRef(null);
  const refEmail = useRef(null);
  const refPass = useRef(null);
  const refPassR = useRef(null);
  const [users, setUsers] = useState(null);
  const [fetchErr, setFetchErr] = useState(false);
  const [userInfo, setUserInfo] = useState({
    username: "",
    email: "",
    password: "",
  });

  const validOptions = Yup.object().shape({
    email: Yup.string()
      .required("email is required")
      .matches(
        /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
        "Please enter a valid email",
      )
      .email("Please enter a valid email")
      .test("emailCheck", "This Email has already been used", function (value) {
        let check = "";
        users.map((user) => {
          if (user.email === value) {
            check = user.email;
          }
        });
        if (value === check) {
          return false;
        } else {
          return true;
        }
      }),
  });
  const formOptions = { resolver: yupResolver(validOptions) };
  const { register, handleSubmit, reset, formState } = useForm(formOptions);
  const { errors } = formState;
  const [errorData, setErrorData] = useState(false);

  /*async function post() {
    setFetchErr(false);
    setLoading(true);
    const response = await fetchWrapper.post(
      "http://localhost:8000/UsersList",
      userInfo
    );
    if (!response.ok) {
      setFetchErr(true);
      setLoading(false);
    } else {
      const response2 = await fetchWrapper.get(
        "http://localhost:8000/UsersList"
      );
      if (!response2.ok) {
        setFetchErr(true);
        setLoading(false);
      } else {
        const data = await response2.json();
        data.map((user) => {
          if (user.username === userInfo.username) {
            dispatch(login(user));
            setLoading(false);
            setFetchErr(false);
          }
        });
      }
    }
  }*/

  async function onSubmit() {
    /*await post();*/
  }
  async function onErrors(data) {
    const err = await data;
    if (err) {
      setErrorData(true);
      console.log(err);
      handleSub(data);
    } else {
      setErrorData(false);
    }
  }
  function handleSub(data) {
    if (!data.username) {
      refUser.current.className = `${styles.check} ${styles.valid}`;
    } else if (data.username) {
      refUser.current.className = `${styles.check} ${styles.invalid}`;
    }

    if (!data.password) {
      refPass.current.className = `${styles.check} ${styles.valid}`;
    } else if (data.password) {
      refPass.current.className = `${styles.check} ${styles.invalid}`;
    }
  }
  function handleInput({ ref, name }) {
    if (errorData) {
      if (name && name.type === "required") {
        ref.current.className = styles.check;
      } else if (name) {
        ref.current.className = `${styles.check} ${styles.invalid}`;
      } else if (!name) {
        ref.current.className = `${styles.check} ${styles.valid}`;
      }
    }
  }
  return (
    <div className={styles.register}>
      <div
        className={styles.fetchErr}
        style={!fetchErr ? { display: "none" } : {}}
      >
        {fetchErr ? "something went wrong, please try again later" : ""}
      </div>
      <form
        className={styles.registerForm}
        onSubmit={handleSubmit(onSubmit, onErrors)}
      >
        <span className={styles.registerTitle}>بازیابی رمز عبور</span>
        <div className={styles.inputBox}>
          <div className={styles.input}>
            <input
              className={styles.registerInput}
              id="email"
              type="text"
              required
              {...register("email", {
                onBlur: (e) => {
                  handleInput({
                    ref: refEmail,
                    name: errors.email,
                  });
                  setUserInfo({ ...userInfo, email: e.target.value });
                },
              })}
            />
            <label htmlFor="email" className={styles.label}>
              ایمیل
            </label>
            <i className={`${styles.inputIcon} fa-solid fa-envelope`}></i>
            <div className={styles.check} ref={refEmail}></div>
          </div>

          <div className={styles.err}>{errors.email?.message}</div>
        </div>
        <div className={styles.ButtonRow}>
          <button
            className={styles.registerButton}
            disabled={loading ? true : false}
            type="submit"
          >
            {loading ? "" : "بازیابی"}
            <div
              className={loading ? styles.loadingOn : styles.loadingOff}
            ></div>
          </button>
          <button
            disabled={loading ? true : false}
            type="button"
            onClick={() => {
              reset();
              setErrorData(false);
              refUser.current.className = styles.check;
              refEmail.current.className = styles.check;
              refPass.current.className = styles.check;
              refPassR.current.className = styles.check;
            }}
            className={styles.reset}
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
