import React from "react";
import style from "./profile.module.css";
import trash from "../../assest/icons/icons8-delete-64.png";
import prf from "../../assest/icons/icons8-male-user-64.png";
import write from "../../assest/icons/icons8-write-64.png";
import myPosts from "../../assest/icons/icons8-folder-64.png";
import userInfo from "../../assest/icons/icons8-profile-64.png";
import Navbar from "../../components/navbar/Navbar";
import Header from "../../components/header/Header";
import pIcon from "../../assest/icons/img.png";
import pPicture from "../../assest/images/prf-pic.jpg";
import { useState } from "react";
import Post from "../../components/post/Post";
import Fro from "../../Fro";
import Write from "../../components/write/Write";
export default function Profile() {
  const [options, setOptions] = useState("profile");
  const [deleteCheck, setDeleteCheck] = useState(false);
  const handleChange = (event) => {
    setOptions(event.target.value);
  };
  const profileContent = () => {
    if (options === "profile") {
      return (
        <div className={style.profileCart}>
          <div className={style.profileImg}>
            <img src={pPicture} alt="" />
            <img src={pIcon} alt="change profile picture" />
          </div>
          <div className={style.profileDetails}>
            <p>username :</p>
            <p>number :</p>
            <p>email :</p>
          </div>
        </div>
      );
    } else if (options === "delete account") {
      return (
        <div className={style.deleteAc}>
          <p>warning !!!</p>
          <label>
            <input
              onChange={(e) => {
                if (e.target.checked) {
                  setDeleteCheck(true);
                } else {
                  setDeleteCheck(false);
                }
              }}
              value={deleteCheck}
              type="checkbox"
            />
            Are you sure you want to permanently delete this account?
            <div className={style.checkbox}>
              <div></div>
            </div>
          </label>
          <button
            style={!deleteCheck ? { background: "gray" } : {}}
            disabled={!deleteCheck ? true : false}
          >
            Delete
          </button>
        </div>
      );
    } else if (options === "my posts") {
      return (
        <div className={style.myPosts}>
          <div className={style.post}>
            <Post />
            <i className={`fa-solid fa-trash-can`}></i>
          </div>
          <div className={style.post}>
            <Post />
            <i className={`fa-solid fa-trash-can`}></i>
          </div>
          <div className={style.post}>
            <Post />
            <i className={`fa-solid fa-trash-can`}></i>
          </div>
        </div>
      );
    } else if (options === "write") {
      return <Write />;
    } else if (options === "change user info") {
      return (
        <div className={style.changeInfo}>
          <form className={style.CIform} action="">
            <input type="text" placeholder="new username" />
            <input type="password" placeholder="currrent password" />
            <input type="password" placeholder="new password" />
            <input type="password" placeholder="repeat new password" />
            <input type="text" placeholder=" new phone number" />
            <input type="email" placeholder=" new email" />
            <button>submit</button>
          </form>
        </div>
      );
    }
  };
  return (
    <>
      <Header />
      <Navbar login={false} />
      <div className={style.profileWrapper}>
        <div className={style.radioInputs}>
          <label className={style.radio}>
            <input
              value="profile"
              checked={options === "profile"}
              type="radio"
              name="radio"
              onChange={handleChange}
            />
            <div className={style.name}>
              <p>profile</p>
              <img src={prf} alt="" />
            </div>
          </label>
          <label className={style.radio}>
            <input
              onChange={handleChange}
              type="radio"
              name="radio"
              value="change user info"
              checked={options === "change user info"}
            />
            <div className={style.name}>
              <p>change user info</p>
              <img src={userInfo} alt="" />
            </div>
          </label>

          <label className={style.radio}>
            <input
              onChange={handleChange}
              type="radio"
              name="radio"
              value="write"
              checked={options === "write"}
            />
            <div className={style.name}>
              <p>write</p>
              <img src={write} alt="" />
            </div>
          </label>
          <label className={style.radio}>
            <input
              onChange={handleChange}
              type="radio"
              name="radio"
              value="my posts"
              checked={options === "my posts"}
            />
            <div className={style.name}>
              <p>my posts</p>
              <img src={myPosts} alt="" />
            </div>
          </label>
          <label className={style.radio}>
            <input
              onChange={handleChange}
              type="radio"
              name="radio"
              value="delete account"
              checked={options === "delete account"}
            />
            <div className={style.name}>
              <p>delete account</p>
              <img src={trash} alt="" />
            </div>
          </label>
        </div>
        {profileContent()}
      </div>
    </>
  );
}
