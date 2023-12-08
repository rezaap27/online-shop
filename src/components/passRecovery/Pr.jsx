import React from "react";
import style from "./pr.module.css";
import Navbar from "../navbar/Navbar";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Pr() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />
      <div className={style.Pr}>
        <form>
          <p>recovery</p>
          <input required type="text" placeholder="username or email" />
          <div>
            <div
              onClick={() => {
                navigate(-1);
              }}
            >
              go back
            </div>
          </div>
          <button>send password</button>
        </form>
      </div>
    </>
  );
}
