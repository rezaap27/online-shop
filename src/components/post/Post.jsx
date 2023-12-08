import React from "react";
import pic from "../../assest/images/music.jpg";
import style from "./post.module.css";

export default function Post(props) {
  return (
    <div key={props.key ? props.key : 1} className={style.post}>
      <img src={pic} alt="" />
      <p className={style.autor}>autor : rezadd43</p>
      <div className={style.TAD}>
        <p className={style.title}>
          {props.title
            ? props.title
            : "Lorem ipsum was purposefully designed to have no meaning, but appear like real text, making it the perfect placeholder"}
        </p>
        <p className={style.DateOfRelease}>2 day ago</p>
      </div>
    </div>
  );
}
