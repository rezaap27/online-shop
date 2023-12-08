import React from "react";
import Navbar from "../../components/navbar/Navbar";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import style from "./cp.module.css";
import { useState } from "react";

export default function CP() {
  const [pass, setPass] = useState(false);
  return (
    <div>
      <Navbar />
      <Header logo={false} searchBar={false} />
      <div className={style.cp}>
        <div
          style={pass ? { display: "none" } : {}}
          className={style.adminForm}
        >
          <p>Control Panel</p>
          <input type="text" placeholder="user" />
          <input type="password" placeholder="password" />
          <button onClick={() => setPass(true)}>Enter</button>
        </div>
        <div style={!pass ? { display: "none" } : {}} className={style.reports}>
          <div className={style.header}>reports</div>
          <ul>
            <li>
              <div className={style.text}>
                <h3>report :</h3>
                <p>something is wrong with this post</p>
              </div>
              <div className={style.actions}>
                <p>View post</p>
                <p>remove the post</p>
              </div>
              <i className={`fa-solid fa-xmark`}></i>
            </li>
            <li>
              <div className={style.text}>
                <h3>report :</h3>
                <p>something is wrong with this post</p>
              </div>
              <div className={style.actions}>
                <p>View post</p>
                <p>remove the post</p>
              </div>
              <i className={`fa-solid fa-xmark`}></i>
            </li>
          </ul>
        </div>
      </div>

      <Footer />
    </div>
  );
}
