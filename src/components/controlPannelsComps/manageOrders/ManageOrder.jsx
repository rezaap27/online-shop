import style from "./manageOrder.module.css";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PulseLoader } from "react-spinners";
import {
  getOrders,
  ordersStatus,
  selectOrders,
  updateOrder,
} from "../../../redux/features/allOrdersSlice";
import { useNavigate } from "react-router-dom";

export default function ManageOrder() {
  const moment = require("moment-jalaali");
  const allOrders = useSelector(selectOrders);
  const dispatch = useDispatch();
  const status = useSelector(ordersStatus);
  const navigate = useNavigate();
  const [filterState, setFS] = useState("all");
  const [newOrder, setNewOrder] = useState(3);
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingOrderId, setLoadingOrderId] = useState(null);
  const [fetchErr, setFetchErr] = useState(false);
  const [ptcValues, setPtcValues] = useState({});

  useEffect(() => {
    let count = 0;

    allOrders.forEach((order) => {
      if (order.orderState.state === "در انتظار بررسی") {
        count += 1;
      }
    });
    setNewOrder(count);
  }, [allOrders]);

  useEffect(() => {
    if (status === "idle") {
      dispatch(getOrders());
    }
  }, [status, dispatch]);

  useEffect(() => {
    setLoading(status === "loading");
  }, [status]);

  function solarDate(ms) {
    return moment(ms).format("jYYYY/jM/jD");
  }

  const handleOrder = async (order, { state, postTrackingCode }) => {
    let newOrderState = {
      ...order.orderState,
      state: state,
      postTrackingCode: postTrackingCode ? postTrackingCode : "",
    };
    let newOrderData = { ...order, orderState: newOrderState };
    setLoadingOrderId(order.id);
    try {
      await dispatch(
        updateOrder({ id: order.id, updatedData: newOrderData }),
      ).unwrap();
    } catch (error) {
      console.log(error);
      setFetchErr(true);
      setTimeout(() => {
        setFetchErr(false);
      }, 3000);
    } finally {
      setLoadingOrderId(null);
    }
  };

  function orderCopm(order) {
    return (
      <div className={style.order} key={order.id}>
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
        <div className={style.orderData}>
          <p>کاربر</p>
          <p>
            {order?.user?.userDetails?.firstName || ""}{" "}
            {order?.user?.userDetails?.lastName || ""}
          </p>
        </div>
        <div className={style.sepLine}></div>
        <div className={style.orderWrapper}>
          <div className={style.orderDetails}>
            <div className={style.orderItems}>
              {order.order?.map((orderItem, i) => {
                return (
                  <div key={i} className="">
                    {orderItem.count} × {orderItem.title}  {" "}
                  </div>
                );
              })}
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
          <div className={style.orderActions}>
            <button
              disabled={order.orderState.state !== "در انتظار بررسی" || loading}
              style={
                order.orderState.state !== "در انتظار بررسی"
                  ? {
                      pointerEvents: "none",
                      background: "gray",
                      color: "black",
                    }
                  : {}
              }
              onClick={() => {
                handleOrder(order, {
                  state: "در حال پردازش",
                  postTrackingCode: null,
                });
              }}
              id={style.acceptOrder}
            >
              {loading ? (
                <PulseLoader margin={5} color="#1d4846ff" size={6} />
              ) : (
                "پذیرش سفارش"
              )}
            </button>
            <button
              disabled={
                order.orderState.state !== "در انتظار بررسی" ||
                loadingOrderId === order.id
              }
              style={
                order.orderState.state !== "در انتظار بررسی"
                  ? {
                      pointerEvents: "none",
                      background: "gray",
                      color: "black",
                    }
                  : {}
              }
              onClick={() => {
                handleOrder(order, {
                  state: "سفارش پذیرفته نشد",
                  postTrackingCode: null,
                });
              }}
              id={style.rejectOrder}
            >
              {loading ? (
                <PulseLoader margin={5} color="#1d4846ff" size={6} />
              ) : (
                "رد سفارش"
              )}
            </button>
            <input
              placeholder="کد رهگیری پستی را وارد کنید"
              disabled={
                order.orderState.state !== "در حال پردازش" ||
                loadingOrderId === order.id
              }
              id={style.postTrakingCode}
              type="text"
              onChange={(e) => {
                setPtcValues({ ...ptcValues, [order.id]: e.target.value });
              }}
            />
            <button
              onClick={() => {
                handleOrder(order, {
                  state: "ارسال شده",
                  postTrackingCode: ptcValues[order.id],
                });
              }}
              style={
                order.orderState.state !== "در حال پردازش"
                  ? {
                      pointerEvents: "none",
                      background: "gray",
                      color: "black",
                    }
                  : {}
              }
              disabled={
                order.orderState.state !== "در حال پردازش" ||
                loadingOrderId === order.id ||
                !ptcValues[order.id]
              }
              id={style.updateOrder}
            >
              {loading ? (
                <PulseLoader margin={5} color="#1d4846ff" size={6} />
              ) : (
                "ثبت کد رهگیری پستی"
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const filteredOrders = () => {
    if (searchInput === "") {
      if (filterState === "all") {
        return allOrders;
      } else {
        return allOrders.filter(
          (order) => order.orderState.state === filterState,
        );
      }
    } else {
      return allOrders.filter(
        (order) => order.orderNumber.toString() === searchInput,
      );
    }
  };

  return (
    <div className={style.manageOrderWrapper}>
      <input
        value={searchInput}
        onChange={(e) => {
          setSearchInput(e.target.value);
        }}
        placeholder="شماره سفارش را اینجا جستجو کنید"
        className={style.searchBox}
        type="search"
      />
      {fetchErr && (
        <div className={style.fetchErr}>
          خطایی رخ داده است، لطفا مجددا تلاش کنید
        </div>
      )}
      <div className={style.filterOrders}>
        <div
          style={filterState === "all" ? { background: "green" } : {}}
          onClick={() => setFS("all")}
        >
          همه
        </div>
        <div
          style={
            filterState === "در انتظار بررسی" ? { background: "green" } : {}
          }
          onClick={() => setFS("در انتظار بررسی")}
        >
          <p>{newOrder}</p>
          سفارش جدید
        </div>
        <div
          style={filterState === "در حال پردازش" ? { background: "green" } : {}} 
          onClick={() => setFS("در حال پردازش")}
        >
          در حال انجام
        </div>
        <div
          style={
            filterState === "سفارش انجام شد" ? { background: "green" } : {}
          }
          onClick={() => setFS("سفارش انجام شد")}
        >
          انجام شده
        </div>
        <div
          style={
            filterState === "سفارش پذیرفته نشد" ? { background: "green" } : {}
          } 
          onClick={() => setFS("سفارش پذیرفته نشد")}
        >
          رد شده
        </div>
      </div>
      {filteredOrders().map((order) => orderCopm(order))}
    </div>
  );
}
