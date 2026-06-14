import React from "react";
import style from "./logo.module.css";
import logo from "../../assest/logo/Black & White Minimalist Aesthetic Initials Font Logo.png";
import girl from "../../assest/images/girl.png";
import pay from "../../assest/icons/icons8-payment-history-64.png";
import del from "../../assest/icons/icons8-delivery-64.png";
import sup from "../../assest/icons/icons8-online-support-64.png";
import refund from "../../assest/icons/icons8-transaction-64.png";
import check from "../../assest/icons/icons8-checkmark-64.png";
import warranty from "../../assest/icons/icons8-warranty-64.png";
export default function Logo(props) {
  return (
    <>
      <div className={style.logo}>
        <img src={logo} alt="" />
        <div className={style.text}>فروشگاه اینترنتی اوستا</div>
        <div className={style.text2}>لذت خرید آسان آسان و مطمئن</div>
      </div>
      <div className={style.topbar}>به اوستا شاپ خوش آمدید</div>
      <div style={props && !props.image ? {display:"none"} : {}} className={style.logoFooter}>
        <div className={style.images}>
          <div className={style.info}>
            <p>پشتیبانی ۲۴ ساعته</p>
            <img src={sup} alt="" />
            <div className={style.bubble}></div>
          </div>
          <div className={style.info}>
            <p>
              ۷ روز ضمانت <br /> بازگشت کالا
            </p>
            <img src={refund} alt="" />
            <div className={style.bubble}></div>
          </div>
          <div className={style.info}>
            <p>
              ارسال در کوتاهترین <br />
              زمان ممکن
            </p>
            <img src={del} alt="" />
            <div className={style.bubble}></div>
          </div>
          <div className={style.info}>
            <p>ضمانت اصالت کالا</p>
            <img src={check} alt="" />
            <div className={style.bubble}></div>
          </div>
          <img src={girl} alt="" />
          <div className={style.info}>
            <p>گارانتی معتبر شرکتی</p> <img src={warranty} alt="" />
            <div className={style.bubble}></div>
          </div>
          <div className={style.info}>
            <p>پرداخت اقساطی</p>
            <img src={pay} alt="" />
            <div className={style.bubble}></div>
          </div>
        </div>
      </div>
    </>
  );
}
