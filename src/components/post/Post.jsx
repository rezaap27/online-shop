import React, { useEffect, useState } from "react";
import style from "./post.module.css";
import { Link } from "react-router-dom";
export default function Post(props) {
  const [inventory, setInventory] = useState(null);
  useEffect(() => {
    if (props.colors[0].inventory > 0) {
      setInventory(true);
    } else {
      setInventory(false);
    }
  }, [props]);
  const Rate = props.colors[0].rate / 10;
  const item = props;

  return (
    <div className={style.wrapper}>
      <div className={style.post}>
        <img src={props.images[0].image} alt="" />
        <div className={style.postData}>
          <div className={style.title}>
            <i></i>
            <Link className={style.link} to="/product" state={{ item }}>
              {props.title}
            </Link>
          </div>
          <div className={style.price}>
            {props.colors[0].price.toLocaleString()}
            <span>تومن</span>
          </div>
          <div
            className={
              inventory
                ? `${style.available} ${style.more}`
                : `${style.unavailable} ${style.more}`
            }
          >
            {inventory ? "موجود" : "ناموجود"}
          </div>
          <div className={style.colors}>
            {props.colors.map((color, index) => {
              return (
                <div
                  key={index}
                  style={{
                    background: `${color.color}`,
                    zIndex: `${-index}`,
                    boxShadow: `0 0 5px  ${color.color}`,
                  }}
                  className={style.color}
                ></div>
              );
            })}
          </div>
          <div className={style.rate}>
            {Rate}
            <i className="fa-solid fa-star"></i>
          </div>
        </div>
      </div>
    </div>
  );
}
