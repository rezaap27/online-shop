import style from "./manageUsers.module.css";
import React from "react";
import { useState, useEffect } from "react";
import {
  useDispatch,
  useSelector,
} from "../../../../node_modules/react-redux/es/exports";
import {
  allProfiles,
  getUsers,
  profileApiStatus,
} from "../../../redux/features/userProfileSlice";
import { useNavigate } from "../../../../node_modules/react-router/dist/index";
import { Link } from "../../../../node_modules/react-router-dom/dist/index";
export default function ManageUsers() {
  const users = useSelector(allProfiles);
  const status = useSelector(profileApiStatus);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    if (status === "idle") {
      dispatch(getUsers());
    }
  }, [status]);
  const matchedUsers = users
    .filter(
      (user) =>
        user.user.username?.includes(searchValue) ||
        user.details.firstName?.includes(searchValue) ||
        +user.details.lastName?.includes(searchValue),
    )
    .slice(0, 5);
  console.log(matchedUsers);
  return (
    <div className={style.manageUserWrapper}>
      <input
        className={style.searchbar}
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value.trim());
        }}
        type="search"
        placeholder="نام یا نام کاربری را وارد کنید"
        name=""
        id=""
      />
      <div className={style.searchResult}>
        {matchedUsers.map((user) => {
          return (
            <div className={style.userProfile}>
              <div>
                <p>نام کاربری</p>
                <p>{user.user.username}</p>
              </div>
              <div>
                <p>نام کامل</p>
                <p>
                  {(user.details.firstName + " " + user.details.lastName).trim()
                    ? user.details.firstName + " " + user.details.lastName
                    : "کاربر جدید"}
                </p>
              </div>
              <div
                onClick={() => {
                  navigate("/userDetails", { state: user });
                }}
              >
                <p>مشاهده پروفایل</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
