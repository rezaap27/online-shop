import React from "react";
import style from "./footer.module.css";
import telegram from "../../assest/icons/icons8-telegram-128.png";
import insta from "../../assest/icons/icons8-insta-128.png";
import linkdin from "../../assest/icons/icons8-linkedin-128.png";
import whatsapp from "../../assest/icons/icons8-whatsapp-128.png";
import en from "../../assest/logo/enamad-3.png";
import en2 from "../../assest/logo/E.png";

export default function Footer() {
  return (
    <>
      <div className={style.topbar}>avesta shop</div>
      <div className={style.footer2}>
        <div id={style.social} className={style.info}>
          <p>با ما در ارتباط باشید</p>
          <img id={style.tel} src={telegram} alt="" />
          <img id={style.insta} src={insta} alt="" />
          <img id={style.linkd} src={linkdin} alt="" />
          <img id={style.wa} src={whatsapp} alt="" />
        </div>
        <div id={style.address} className={style.info}>
          <div>درباره ما</div>
          <p className={style.wrapper}>
            <p className={style.title}>آدرس</p>
            <p className={style.desc} id={style.add}>
              تهران , خیابان ولیعصر , خیابان احمدی , پاساژ پاسارگاد , پلاک ۴۱{" "}
            </p>
          </p>
          <p className={style.wrapper}>
            <p className={style.title}>شماره تلفن</p>
            <p className={style.desc}>۰۹۱۱۱۱۱۱۱۱۱</p>
          </p>
          <p className={style.wrapper}>
            <p className={style.title}>ایمیل</p>
            <p className={style.desc}>www.avesta@gmail.com</p>
          </p>
          <p className={style.wrapper}>
            <p className={style.title}>کد پستی</p>
            <p className={style.desc}>۱۲۳۴۵۶۷۸۹</p>
          </p>
        </div>

        <div id={style.questions} className={style.info}>
          <div>پرسش های متدوال</div>
          <p className={style.p}>قوانین عمومی</p>
          <p className={style.p}>رویه ارسال کالا</p>
          <p className={style.p}>رویه بازگرداندن کالا</p>
          <p className={style.p}>شیوه های پرداخت</p>
          <p className={style.p}>نحوه ثبت سفارش</p>
          <p className={style.p}>حریم خصوصی</p>
          <p className={style.p}>گزارش باگ</p>
        </div>
        <div className={style.more}>
          <img src={en} alt="" />
          <img src={en2} alt="" />
        </div>
        <p className={style.hag}>
          تمام حقوق این وبسایت متعلق به فروشگاه اوستا میباشد
        </p>
      </div>
    </>
  );
}
/*        <div className={style.info}>
          <p>با ما در ارتباط باشید</p>
          <div className={style.social}>
            <img src={telegram} alt="" />
            <img src={insta} alt="" />
          </div>
          <div className={style.social}>
            <img src={linkdin} alt="" />
            <img src={whatsapp} alt="" />
          </div>
        </div>*/

/*        <div className={style.info}>
          <p>
            تمام حقوق این وبسایت متعلق به فروشگاه اوستا میباشد
          </p>
        </div> */
