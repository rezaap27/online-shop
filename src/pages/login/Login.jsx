import React from "react";
import style from "./login.module.css";
import pic from "../../assest/images/Rectangle 3.png";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";

export default function Login() {
  return (
    <>
      <Navbar />
      <div className={style.login}>
        <form>
          <p>login</p>
          <input required type="text" placeholder="username" />
          <input required type="password" placeholder="password" />
          <div>
            <div>
              <Link className={style.link} to="/recovery">
                i forgot my password
              </Link>
            </div>
            <div>
              <Link className={style.link} to="/register">
                i don't have an account
              </Link>
            </div>
          </div>
          <button>login</button>
        </form>
      </div>
    </>
  );
}
//<img src={pic} alt="" />;
