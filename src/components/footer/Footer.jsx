import React from "react";
import style from "./footer.module.css";
import books from "../../assest/images/books.png";
import insta from "../../assest/icons/icons8-insta-128.png";
import tel from "../../assest/icons/icons8-telegram-128.png";
import WA from "../../assest/icons/icons8-whatsapp-128.png";
import linkD from "../../assest/icons/icons8-linkedin-128.png";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className={style.footer}>
      <div className={style.sec1}>
        <h2>{"About us ;)"}</h2>
        <ul>
          <li>number : 09098976543</li>
          <li>address : iran , some where </li>
          <li>email : www.somebody@gmail.com</li>
          <li>Postal code : 345382-34078</li>
        </ul>
      </div>
      <div className={style.sec2}>
        <p>
          <Link to="/control" className={style.controlPanel}>admin panel</Link>
        </p>
        <p>Established in 2023</p>
        <p>Design by : AvestA Group </p>
        <div className={style.social}>
          <img src={tel} alt="" />
          <img src={WA} alt="" />
          <img src={linkD} alt="" />
          <img src={insta} alt="" />
        </div>
      </div>
      <img className={style.img} src={books} alt="" />
    </div>
  );
}
