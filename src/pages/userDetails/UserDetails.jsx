import {
  useDispatch,
  useSelector,
} from "../../../node_modules/react-redux/es/exports";
import {
  Link,
  useLocation,
} from "../../../node_modules/react-router-dom/dist/index";
import { useNavigate } from "../../../node_modules/react-router/dist/index";
import { selectAllItems } from "../../redux/features/allItemsSlice";
import { getOrders, ordersStatus, selectOrders } from "../../redux/features/allOrdersSlice";
import style from "./userDetails.module.css";
import React, { useEffect, useState } from "react";
export default function UserDetails() {
  const state = useLocation().state;
  const allOrders = useSelector(selectOrders);
  const status = useSelector(ordersStatus);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fullName = state.details.firstName + " " + state.details.lastName;
  const [userOrder, setUserOrder] = useState([]);
  const [optionsState, setOptionState] = useState("userData");

  useEffect(() => {
    if (status === "idle") {
      dispatch(getOrders());
    }
  }, [status, dispatch]);

  useEffect(() => {
    let currentUserOrders = allOrders.filter(
      (order) =>
        order.user.userDetails.firstName +
          " " +
          order.user.userDetails.lastName ===
        fullName,
    );
    setUserOrder(currentUserOrders);
  }, [allOrders]);
  return (
    <div className={style.userDetailsWrapper}>
      <div className={style.userDetails}>
        <div className={style.titles}>
          <p className={style.username}>{state.user.username}</p>
          <p
            onClick={() => {
              setOptionState("userData");
            }}
            style={optionsState === "userData" ? { background: "#d5eae8" } : {}}
            className={style.title}
          >
            اطلاعات کاربر
          </p>
          <p
            style={optionsState === "orders" ? { background: "#d5eae8" } : {}}
            onClick={() => {
              setOptionState("orders");
            }}
            className={style.title}
          >
            سفارش ها
          </p>
        </div>
        <div
          style={
            optionsState !== "userData"
              ? { display: "none" }
              : { display: "flex" }
          }
          className={style.userData}
        >
          <div>
            <p>{fullName}</p>
            <p>نام و نام خانوادگی</p>
          </div>
          <div>
            <p>{state.user.email}</p>
            <p>ایمیل</p>
          </div>
          <div>
            <p>{state.details.phoneNumber}</p>
            <p>شماره تماس</p>
          </div>
          <div>
            <p>{state.details.postalCode}</p>
            <p>کد پستی</p>
          </div>
          <div>
            <p>{state.details.state}</p>
            <p>استان</p>
          </div>
          <div>
            <p>{state.details.city}</p>
            <p>شهر</p>
          </div>
          <div>
            <p>{state.details.address}</p>
            <p>آدرس</p>
          </div>
        </div>

        <div
          style={
            optionsState !== "orders"
              ? { display: "none" }
              : { display: "flex" }
          }
          className={style.ordersData}
        >
          {userOrder.map((order) => {
            return (
              <div key={order.id} className={style.order}>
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
                  <p>{order.purchusDate}</p>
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
          })}
        </div>
      </div>
    </div>
  );
}
