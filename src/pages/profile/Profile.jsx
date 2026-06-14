import React, { useEffect } from "react";
import { currentUser } from "../../redux/features/userProfileSlice";
import {
  useDispatch,
  useSelector,
} from "../../../node_modules/react-redux/es/exports";
import { useState } from "react";
import style from "./profile.module.css";
import { Link } from "../../../node_modules/react-router-dom/dist/index";
import {
  getOrders,
  ordersStatus,
  selectOrders,
} from "../../redux/features/allOrdersSlice";
import {
  useLocation,
  useNavigate,
  useParams,
} from "../../../node_modules/react-router/dist/index";

export default function Profile() {
  const userProfile = useSelector(currentUser);
  const allOrders = useSelector(selectOrders);
  const status = useSelector(ordersStatus);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [userOrders, setUO] = useState([]);
  const moment = require("moment-jalaali");
  const username = userProfile.user.username;
  const { section } = useParams();
  /*const [section, setSection] = useState(
    location.state === "orders" ? "orders" : "details",
  );*/
  console.log(location.state, section);
  useEffect(() => {
    if (status === "idle") {
      dispatch(getOrders());
    }
  }, [status]);
  useEffect(() => {
    let UO = allOrders.filter((order) => {
      return order?.user?.username === username;
    });
    setUO(UO);
  }, [allOrders]);
  function solarDate(ms) {
    return <div> {moment(ms).format("jYYYY/jM/jD")}</div>;
  }
  return (
    <div className={style.profile}>
      <div className={style.profileHeader}>
        <div className={style.name}>
          {userProfile.details.firstName +
            " " +
            userProfile.details.lastName}{" "}
        </div>

        <div
          className={style.profileSection}
          onClick={() => {
            navigate("/profile/details");
          }}
          style={
            section === "details"
              ? {
                  background: "#ffa600ff",
                  color: "white",
                  boxShadow: "0 0 15px rgba(248, 188, 83, 1)",
                }
              : {}
          }
        >
          مشخصات
        </div>
        <div
          className={style.profileSection}
          onClick={() => {
            navigate("/profile/orders");
          }}
          style={
            section === "orders"
              ? {
                  background: "#ffa600ff",
                  color: "white",
                  boxShadow: "0 0 15px rgba(248, 188, 83, 1)",
                }
              : {}
          }
        >
          سفارش ها
        </div>

        <Link className={style.profileSection} to="/saved">
          <div
            style={
              section === "savedPosts"
                ? {
                    background: "#ffa600ff",
                    color: "white",
                    boxShadow: "0 0 15px rgba(248, 188, 83, 1)",
                  }
                : {}
            }
          >
            {" "}
            مورد علاقه
          </div>
        </Link>
      </div>
      <div className={style.sectionDisplay}>
        <div
          className={style.orders}
          style={section !== "orders" ? { display: "none" } : {}}
        >
          {userOrders.length >= 1 ? (
            userOrders?.map((order) => {
              return (
                <div className={style.order}>
                  <div className={style.orderData}>
                    <p>شماره سفارش</p>
                    <p>{order.orderNumber}</p>
                  </div>
                  <div className={style.orderData}>
                    <p>وضعیت سفارش</p>
                    <p>{order.orderState.state}</p>
                  </div>
                  <div className={style.orderData}>
                    <p>تاریخ ثبت</p>
                    <p>{solarDate(order.purchusDate)}</p>
                  </div>
                  <div
                    onClick={() => {
                      navigate("/orderDetails", { state: order });
                    }}
                    className={style.moreDetails}
                  >
                    اطلاعات بیشتر
                  </div>
                </div>
              );
            })
          ) : (
            <div className={style.noOrder}>سفارشی ثبت نشده</div>
          )}
        </div>
        <div
          className={style.details}
          style={section !== "details" ? { display: "none" } : {}}
        >
          <ul className={style.userData}>
            <li>
              <p className={style.detailsTitle}>نام کاربری</p>
              <p className={style.detailsExp}>{username}</p>
            </li>
            <li>
              <p className={style.detailsTitle}>کد پستی</p>
              <p className={style.detailsExp}>
                {userProfile.details.postalCode}
              </p>
            </li>
            <li>
              <p className={style.detailsTitle}>شماره تلفن</p>
              <p className={style.detailsExp}>
                {userProfile.details.phoneNumber}
              </p>
            </li>
            <li>
              <p className={style.detailsTitle}>استان</p>
              <p className={style.detailsExp}>{userProfile.details.state}</p>
            </li>
            <li>
              <p className={style.detailsTitle}>شهر</p>
              <p className={style.detailsExp}> {userProfile.details.city}</p>
            </li>
            <li>
              <p className={style.detailsTitle}>ایمیل</p>
              <p id={style.email} className={style.detailsExp}>
                {userProfile.user.email}
              </p>
            </li>
            <li>
              <p className={style.detailsTitle}>آدرس</p>
              <p className={style.detailsExp} id={style.address}>
                {userProfile.details.address}
              </p>
            </li>
            <Link
              className={style.changeData}
              to="/setData"
              state={userProfile}
            >
              <div> تغییر و تکمیل اطلاعات</div>
            </Link>
          </ul>
        </div>
        <div className={style.savedPosts}></div>
      </div>
    </div>
  );
}
