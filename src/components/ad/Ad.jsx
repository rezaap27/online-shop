import React from "react";
import style from "./ad.module.css";
import { useSelector } from "../../../node_modules/react-redux/es/exports";
import { allAds } from "../../redux/features/adsSlice";

export default function Ad() {
  const ads = useSelector(allAds);
  return (
    <div className={style.ads}>
      <p className={style.title}>تبلیغات</p>
      <div className={style.adsRow}>
        {ads.map((ad, index) => {
          return (
            <div
              key={index}
              style={{ backgroundImage: `url(${ad.image})` }}
              className={style.ad}
            >
              <a href={ad.link}>بیشتر بدانید</a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
