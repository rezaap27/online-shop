import React, { useEffect } from "react";
import { useState } from "react";
import style from "./orderDetails.module.css";
import { useLocation } from "../../../node_modules/react-router/dist/index";

export default function OrderDetails() {
    const moment = require("moment-jalaali");
  const location = useLocation();
  const orderData = location.state;
  const [totalPrice, setTotalPrice] = useState(0);
  useEffect(() => {
    let price = 0;
    orderData.order.map((item) => {
      price += item.offerPrice;
    });
    setTotalPrice(price);
  }, [orderData]);
    function solarDate(ms) {
    return <div> {moment(ms).format("jYYYY/jM/jD")}</div>;
  }
  return (
    <div className={style.orderDetails}>
      <div className={style.allDetails}>
        <div className={style.items}>
          <div className={style.orderTitle}>
            <p className={style.title}>کالا</p>
            <p className={style.title}>تعداد </p>
            <p className={style.title}>رنگ</p>
            <p className={style.title}>قیمت</p>
          </div>
          {orderData?.order?.map((item, i) => {
            return (
              <div key={i} className={style.orderItem}>
                <p className={style.itemTitle}>{item.title}</p>
                <p className={style.itemCount}> {item.count}</p>
                <p
                  className={style.itemColor}
                  style={{
                    backgroundColor: item.color,
                  }}
                ></p>
                <p className={style.itemPrice}>{item.offerPrice}</p>
              </div>
            );
          })}
        </div>
        <div className={style.details}>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>قیمت نهایی</p>
            <p className={style.otherDetailsData}>{orderData?.totalPrice}</p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>کد سفارش</p>
            <p className={style.otherDetailsData}>{orderData?.orderNumber}</p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>وضعیت سفارش</p>
            <p className={style.otherDetailsData}>
              {orderData?.orderState.state}
            </p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>ارسال شده توسط</p>
            <p className={style.otherDetailsData}>{orderData?.postWith}</p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>کد رهگیری پستی</p>
            <p className={style.otherDetailsData}>
              {orderData?.orderState.postTrackingCode
                ? orderData?.orderState.postTrackingCode
                : "ثبت نشده"}
            </p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>ثبت شده در تاریخ</p>
            <p className={style.otherDetailsData}>{solarDate(orderData?.purchusDate)}</p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>کاربر</p>
            <p className={style.otherDetailsData}>
              {orderData?.user?.userDetails.firstName +
                " " +
                orderData?.user?.userDetails.lastName}
            </p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>آدرس</p>
            <p className={style.otherDetailsData}>
              {orderData?.user?.userDetails.address}
            </p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>کدپستی</p>
            <p className={style.otherDetailsData}>
              {orderData?.user?.userDetails.postalCode}
            </p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>استان</p>
            <p className={style.otherDetailsData}>
              {orderData?.user?.userDetails.state}
            </p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>شهر</p>
            <p className={style.otherDetailsData}>
              {orderData?.user?.userDetails.city}
            </p>
          </div>
          <div className={style.otherDetails}>
            <p className={style.otherDetailsTitle}>شماره تلفن</p>
            <p className={style.otherDetailsData}>
              {orderData?.user?.userDetails.phoneNumber}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
