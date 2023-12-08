import React from "react";
import style from "./navbar.module.css";
import loginIcon from "../../assest/icons/icons8-login-64.png";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Navbar(props) {
  const navigate = useNavigate();
  const [homeSelected, setHomeSelected] = useState(false);
  const [categoriesSelected, setCategoriesSelected] = useState(false);
  const [profileSelected, setProfileSelected] = useState(false);
  return (
    <div className={style.navbar}>
      <ul className={style.menu}>
        <li
          style={homeSelected ? { color: "black" } : {}}
          onClick={() => {
            setHomeSelected(true);
            setCategoriesSelected(false);
            setProfileSelected(false);
          }}
        >
          <Link className={style.link} to="/">
            Home
          </Link>
          <div
            className={homeSelected ? `${style.UL}  ${style.ULA}` : style.UL}
          ></div>
        </li>
        <li
          style={categoriesSelected ? { color: "black" } : {}}
          onClick={() => {
            setHomeSelected(false);
            setCategoriesSelected(true);
            setProfileSelected(false);
          }}
        >
          <Link className={style.link} to="/categories">
            Categories
          </Link>
          <div
            className={
              categoriesSelected ? `${style.UL}  ${style.ULA}` : style.UL
            }
          ></div>
        </li>
        <li
          style={profileSelected ? { color: "black" } : {}}
          onClick={() => {
            setHomeSelected(false);
            setCategoriesSelected(false);
            setProfileSelected(true);
          }}
        >
          <Link className={style.link} to="/profile">
            Profile
          </Link>
          <div
            className={profileSelected ? `${style.UL}  ${style.ULA}` : style.UL}
          ></div>
        </li>
      </ul>
      <div
        style={!props.login ? { display: "none" } : {}}
        className={style.login}
        onClick={() => {
          navigate("/login");
        }}
      >
        <img className={style.loginIc} src={loginIcon} alt="" />
        <p>Login</p>
      </div>
    </div>
  );
}
