import React from "react";
import style from "./controlPanel.module.css";
import { useState, useEffect } from "react";
import { UseSelector, useDispatch } from "react-redux";
import NewPost from "../../components/controlPannelsComps/newPost/NewPost";
import DeletePost from "../../components/controlPannelsComps/deletePost/DeletePost";
import ManageOrder from "../../components/controlPannelsComps/manageOrders/ManageOrder";
import ManageUsers from "../../components/controlPannelsComps/manage users/ManageUsers";
import ManageAds from "../../components/controlPannelsComps/manageAds/ManageAds";
import ManageComments from "../../components/controlPannelsComps/manageComments/ManageComments";
export default function ControlPanel() {
  const status = useEffect(() => {}, []);
  const [stage, setStage] = useState("comments");
  function display() {
    switch (stage) {
      case "addPost":
        return <NewPost />;
        break;
      case "removePost":
        return <DeletePost />;
        break;
      case "manageOrders":
        return <ManageOrder />;
        break;
      case "manageAds":
        return <ManageAds />;
        break;
      case "users":
        return <ManageUsers />;
        break;
      case "comments":
        return <ManageComments />;
        break;
    }
  }
  return (
    <div className={style.controlPanelWrapper}>
      <div className={style.options}>
        <p
          style={stage === "addPost" ? { backgroundColor: "#a4a8ac" } : {}}
          onClick={() => {
            setStage("addPost");
          }}
        >
          اضافه کردن محصول
        </p>
        <p
          style={stage === "removePost" ? { backgroundColor: "#a4a8ac" } : {}}
          onClick={() => {
            setStage("removePost");
          }}
        >
          ویرایش و حذف محصول
        </p>
        <p
          style={stage === "manageOrders" ? { backgroundColor: "#a4a8ac" } : {}}
          onClick={() => {
            setStage("manageOrders");
          }}
        >
          مدیریت سفارش ها
        </p>
        <p
          style={stage === "manageAds" ? { backgroundColor: "#a4a8ac" } : {}}
          onClick={() => {
            setStage("manageAds");
          }}
        >
          مدیریت تبلیغات
        </p>
        <p
          style={stage === "users" ? { backgroundColor: "#a4a8ac" } : {}}
          onClick={() => {
            setStage("users");
          }}
        >
          کاربر ها
        </p>
        <p
          style={stage === "comments" ? { backgroundColor: "#a4a8ac" } : {}}
          onClick={() => {
            setStage("comments");
          }}
        >
          کامنت ها
        </p>
      </div>
      <div className={style.controlPanelDisplay}>{display()}</div>
    </div>
  );
}
