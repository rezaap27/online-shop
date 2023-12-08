import React from "react";
import style from "./register.module.css";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";

export default function Register() {
  return (
    <>
      <Navbar />
      <div className={style.register}>
        <form>
          <p>register</p>
          <input required type="text" placeholder="username" />
          <input required type="email" placeholder="email" />
          <input required type="password" placeholder="password" />
          <input required type="password" placeholder="repeat password" />
          <input required type="text" placeholder="phone number" />
          <div>
            <div>
              <Link className={style.link} to="/login">
                i already have an account
              </Link>
            </div>
          </div>
          <button>register</button>
        </form>
      </div>
    </>
  );
}
