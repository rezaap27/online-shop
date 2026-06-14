import React, { useEffect, useState } from "react";
import style from "./shopping.module.css";
import { useDispatch, useSelector } from "react-redux";
import { addOrder, ordersStatus } from "../../redux/features/allOrdersSlice";
import {
  IncreaseQuantity,
  DecreaseQuantity,
  emptyCart,
  items,
} from "../../redux/features/shoppingSlice";
import { currentUser, isLoggedIn } from "../../redux/features/userProfileSlice";
import { useNavigate, Link } from "react-router-dom";

export default function ShoppingCart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector(currentUser);
  const Items = useSelector(items);
  const [price, setPrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [fetchErr, setFetchErr] = useState(false);
  const status = useSelector(ordersStatus);
  const [deliveryOptions, setDeliveryOptions] = useState({
    deliveryWith: "ارسال با پست پیشتاز",
    price: 180000,
  });
  const loggedIn = useSelector(isLoggedIn);

  useEffect(() => {
    if (Items.length < 1) {
      setPrice(0);
      setDiscount(0);
      setTotal(0);
    }
  }, [Items]);

  useEffect(() => {
    setLoading(status === "loading");
  }, [status]);

  useEffect(() => {
    let priceSum = 0;
    let discountSum = 0;

    Items.forEach((item) => {
      priceSum += item.count * item.price;
      if (item.discount) {
        discountSum += ((item.discount * item.price) / 100) * item.count;
      }
    });

    setPrice(priceSum);
    setDiscount(discountSum);
    setTotal(priceSum - discountSum + deliveryOptions.price);
  }, [Items, deliveryOptions]);

  const handleSubmit = async () => {
    if (!loggedIn) {
      navigate("/login");
      return;
    }

    if (!user?.user?.username) {
      console.error("User data is missing");
      setFetchErr(true);
      setTimeout(() => setFetchErr(false), 3000);
      return;
    }

    const newOrder = {
      user: {
        username: user.user.username,
        userDetails: user.details,
      },
      order: Items,
      totalPrice: total,
      purchusDate: new Date().getTime(),
      postWith: deliveryOptions.deliveryWith,
      orderState: { postTrackingCode: "", state: "در انتظار بررسی" },
      orderNumber: Math.floor(Math.random() * 900000) + 100000,
    };

    try {
      setLoading(true);
      await dispatch(addOrder(newOrder)).unwrap();
      alert("سفارش شما با موفقیت ثبت شد");
      dispatch(emptyCart());
      navigate("/");
    } catch (error) {
      console.log("Error in submitting order:", error);
      setFetchErr(true);
      setTimeout(() => setFetchErr(false), 3000);
    } finally {
      setLoading(false);
    }
  };
  console.log(Items);
  return (
    <div>
      <div className={style.shoppingList}>
        {fetchErr && (
          <div className={style.fetchErr}>
            خطایی رخ داده است، لطفا مجددا تلاش کنید
          </div>
        )}
        <div className={style.Products}>
          {Items.length > 0 ? (
            Items.map((item, i) => (
              <div key={item.id || i}>
                <div className={style.Product}>
                  <img
                    className={style.ProductImage}
                    src={item.img || "img"}
                    alt={item.title || "product"}
                  />
                  <div className={style.nameAndCount}>
                    <div className={style.name}>{item.title}</div>
                    <div className={style.countAndColor}>
                      <div
                        style={{ background: item.color }}
                        className={style.color}
                      ></div>
                      <div className={style.warranty}>({item.warranty})</div>
                    </div>
                  </div>
                  <div className={style.priceWrapper}>
                    <div className={style.count}>
                      <div
                        onClick={() => dispatch(IncreaseQuantity(item.id))}
                        className={style.up}
                      >
                        +
                      </div>
                      <div className={style.number}>{item.count}</div>
                      <div
                        onClick={() => dispatch(DecreaseQuantity(item.id))}
                        className={style.down}
                      >
                        --
                      </div>
                    </div>
                    <div className={style.price}>
                      <div className={style.priceNumber}>
                        {(item.offerPrice || item.price).toLocaleString()}{" "}
                      </div>
                      <div className={style.toman}>
                        تو
                        <br />
                        من
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className={style.emptyShop}>
              سبد خرید شما خالی است <br />{" "}
              <Link className={style.link} to="/">
                بازگشت به فروشگاه
              </Link>
            </div>
          )}
        </div>
        <div className={style.total}>
          <div className={style.deliveryOptions}>
            <h2 className={style.deliveryOptionsTitle}>انتخاب روش ارسال</h2>
            <div className={style.options}>
              {[
                { name: "ارسال با پست پیشتاز", price: 180000 },
                { name: "ارسال با تیپاکس", price: 200000 },
                { name: "ارسال با باربری", price: 350000 },
                { name: "تحویل حضوری", price: 0 },
              ].map((option) => (
                <div key={option.name} className={style.option}>
                  <p className={style.optionTitle}>
                    ({option.price.toLocaleString()}) {option.name}
                  </p>
                  <div
                    style={
                      deliveryOptions.deliveryWith === option.name
                        ? { background: "aqua" }
                        : {}
                    }
                    onClick={() =>
                      setDeliveryOptions({
                        ...deliveryOptions,
                        deliveryWith: option.name,
                        price: option.price,
                      })
                    }
                    className={style.selector}
                  ></div>
                </div>
              ))}
            </div>
          </div>
          <div className={style.totalPrice}>
            <div className={style.totalPriceTitle}>
              <p>عنوان</p>
              <p>تعداد</p>
            </div>
            <ul className={style.ProductsList}>
              {Items.map((item, index) => (
                <li key={index}>
                  <div className={style.ProductName}>{item.title}</div>
                  <div className={style.ProductCount}>{item.count}</div>
                </li>
              ))}
            </ul>
            <div className={style.Conclusion}>
              <p className={style.ConclusionTitle}>جمع بندی</p>
              <ul className={style.ConclusionList}>
                <li>
                  <p className={style.ConclusionListTitle}>مجموع کل</p>
                  <div className={style.ConclusionListPrice}>
                    {price.toLocaleString()}
                    <div className={style.toman}>تومان</div>
                  </div>
                </li>
                <li>
                  <p className={style.ConclusionListTitle}>میزان تخفیف</p>
                  <div className={style.ConclusionListPrice}>
                    {discount.toLocaleString()}
                    {discount !== 0 && <div className={style.toman}>تومان</div>}
                  </div>
                </li>
                <li>
                  <p className={style.ConclusionListTitle}>هزینه ارسال</p>
                  <div className={style.ConclusionListPrice}>
                    {deliveryOptions.price.toLocaleString()}
                    {deliveryOptions.price !== 0 && (
                      <div className={style.toman}>تومان</div>
                    )}
                  </div>
                </li>
                <li>
                  <p className={style.ConclusionListTitle}>مبلغ نهایی</p>
                  <div
                    id={style.finalAmount}
                    className={style.ConclusionListPrice}
                  >
                    {total.toLocaleString()}
                    <div className={style.toman}>تومان</div>
                  </div>
                </li>
              </ul>
              <button
                disabled={loading || !Items || Items.length === 0}
                onClick={handleSubmit}
              >
                {loading ? "در حال ثبت..." : "ثبت خرید"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
