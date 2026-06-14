import React, { useEffect, useState } from "react";
import styles from "./header.module.css";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { items } from "../../redux/features/shoppingSlice";
import SearchResult from "../searchResult/SearchResult";
import { isLoggedIn, logout } from "../../redux/features/userProfileSlice";
import { useDispatch } from "../../../node_modules/react-redux/es/exports";
export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [angel, setAngel] = useState(0);
  const [item, setItem] = useState(null);
  const initialState = `${angel}deg`;
  const [scrollDirection, setScrollDirection] = React.useState(null);
  const state = useSelector(items);
  const [itemsOnList, setItems] = useState(state.length);
  const loggedIn = useSelector(isLoggedIn);
  const [lastCheck, setLastCheck] = useState(false);
  useEffect(() => {
    setItems(state.length);
  }, [state]);
  React.useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateScrollDirection = () => {
      const scrollY = window.scrollY;
      const direction = scrollY > lastScrollY ? "down" : "up";
      if (
        direction !== scrollDirection &&
        (scrollY - lastScrollY > 5 || scrollY - lastScrollY < -5)
      ) {
        setScrollDirection(direction);
      }
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };
    window.addEventListener("scroll", updateScrollDirection); // add event listener
    return () => {
      window.removeEventListener("scroll", updateScrollDirection); // clean up
    };
  }, [scrollDirection]);

  useEffect(() => {
    window.document.documentElement.style.setProperty("--r", initialState);
    x();
  }, [angel]);
  const x = () => {
    let num = angel / 360;
    let decimal = Number((num - Math.floor(num)).toFixed(1)) * 10;
    setItem(decimal);
  };
  return (
    <>
      <div
        className={
          scrollDirection === "up"
            ? `${styles.header} ${styles.appear}`
            : scrollDirection === "down"
              ? `${styles.header} ${styles.disappear}`
              : `${styles.header}`
        }
      >
        <div
          style={lastCheck ? { display: "flex" } : {}}
           className={
          scrollDirection === "up"
            ? `${styles.lastCheckWrapper} ${styles.lastCheckDesappear}`
            : scrollDirection === "down"
              ? `${styles.lastCheckWrapper} ${styles.lastCheckAppear}`
              : `${styles.lastCheckWrapper}`
        }
        >
          <div className={styles.lastCheck}>
از حساب خود خارج شوید ؟            <div className={styles.buttons}>
              <button
                onClick={async () => {
                  dispatch(logout());
                  setLastCheck(false);
                }}
              >
                بله
              </button>
              <button
                onClick={() => {
                  setLastCheck(false);
                }}
              >
                بازگشت
              </button>
            </div>
          </div>
        </div>
        <div className={styles.toolbar}>
          <div
            id={styles.i1}
            className={
              item !== 3
                ? styles.toolbarItem
                : `${styles.toolbarItem} ${styles.active}`
            }
          >
            <i
              onClick={() => {
                navigate("/profile/details");
              }}
              className={`fa-solid fa-user`}
            ></i>
          </div>
          <div
            id={styles.i2}
            className={
              item !== 1
                ? styles.toolbarItem
                : `${styles.toolbarItem} ${styles.active}`
            }
          >
            <i
              onClick={() => {
                loggedIn ? setLastCheck(true) : navigate("/register");
              }}
              className={
                loggedIn
                  ? "fa-solid fa-arrow-right-from-bracket"
                  : ` fa-solid fa-right-to-bracket `
              }
            ></i>
          </div>
          <div
            id={styles.i3}
            className={
              item !== 0
                ? styles.toolbarItem
                : `${styles.toolbarItem} ${styles.active}`
            }
          >
            <i
              onClick={() => {
                navigate("/");
              }}
              className={` fa-solid fa-house`}
            ></i>
          </div>
          <div
            id={styles.i4}
            className={
              item !== 9
                ? styles.toolbarItem
                : `${styles.toolbarItem} ${styles.active}`
            }
          >
            <i className={`fa-regular fa-rectangle-list`}></i>
          </div>
          <div
            id={styles.i5}
            className={
              item !== 8
                ? styles.toolbarItem
                : `${styles.toolbarItem} ${styles.active}`
            }
          >
            <i
              onClick={() => {
                navigate("/saved");
              }}
              className={`fa-solid fa-bookmark`}
            ></i>
          </div>
          <div
            id={styles.i6}
            className={
              item !== 6
                ? styles.toolbarItem
                : `${styles.toolbarItem} ${styles.active}`
            }
          >
            <i
              onClick={() => {
                navigate("/profile/orders");
              }}
              className={`fa-solid fa-truck-ramp-box`}
            ></i>{" "}
          </div>
          <div
            id={styles.i7}
            className={
              item !== 5
                ? styles.toolbarItem
                : `${styles.toolbarItem} ${styles.active}`
            }
          >
            <i className={`fa-solid fa-award`}></i>
          </div>
          <div
            onClick={() => {}}
            id={styles.i8}
            className={
              item !== 4
                ? styles.toolbarItem
                : `${styles.toolbarItem} ${styles.active}`
            }
          >
            <i className={`fa-solid fa-headset`}></i>
          </div>

          <div className={styles.centerCircle}>
            <p className={styles.title}>
              {item === 3
                ? "پروفایل"
                : item === 1 && !loggedIn
                  ? "ورود"
                  : item === 1 && loggedIn
                    ? "خروج ار حساب"
                    : item === 0
                      ? "خانه"
                      : item === 4
                        ? "پشتیبانی"
                        : item === 5
                          ? "گارانتی"
                          : item === 6
                            ? "پیگیری"
                            : item === 8
                              ? "مورد علاقه"
                              : item === 9
                                ? "لیست محصولات"
                                : ""}
            </p>
          </div>
        </div>

        <div className={styles.topbar}>
          <button
            className={styles.nextB}
            onClick={() => {
              setAngel(angel + 45);
            }}
          >
            <i className={`fa-solid fa-chevron-up`}></i>
          </button>
          <button
            className={styles.backB}
            onClick={() => {
              setAngel(angel - 45);
            }}
          >
            <i className={`fa-solid fa-chevron-up`}></i>
          </button>
        </div>
        <div
          onClick={() => {
            navigate("/shoppingList");
          }}
          className={`${styles.topbarItem}`}
        >
          <p>سبد خرید</p>
          <i
            // style={}
            className={`fa-solid fa-basket-shopping`}
          ></i>
          <div
            //style={}
            className={styles.itemsCount}
          >
            {itemsOnList}
          </div>
        </div>
        <div className={styles.searchbar}>
          <SearchResult />
        </div>
      </div>
    </>
  );
}
//
/*
<div className={styles.image}>
          <div className={styles.infoBox}>
            <div className={styles.info}>
              <p>پشتیبانی ۲۴ ساعته</p>
              <img src={sup} alt="" />
            </div>
            <div className={styles.info}>
              <p>
                ۷ روز ضمانت <br /> بازگشت کالا
              </p>
              <img src={refund} alt="" />
            </div>
            <div className={styles.info}>
              <p>
                ارسال در کوتاهترین <br />
                زمان ممکن
              </p>
              <img src={del} alt="" />
            </div>
            <div className={styles.info}>
              <p>پرداخت اقساطی</p>
              <img src={pay} alt="" />
            </div>
          </div>
          <div className={styles.line}></div>
        </div>*/
/*        <div
          id={styles.i3}
          className={
            item !== 0
              ? styles.toolbarItem
              : `${styles.toolbarItem} ${styles.active}`
          }
        >
          <i
            className={item !== 0 ? styles.toolbarItem : ` fa-solid fa-house`}
          ></i>
        </div>*/
/*import React, { useEffect, useState } from "react";
import styles from "./toolbar.module.css";
import homeIcon from "../../assest/images/icons8-home-48.png";
import uesrIcon from "../../assest/images/icons8-user-48.png";
import loginIcon from "../../assest/images/icons8-login-48(1).png";
import shCIcon from "../../assest/images/icons8-shopping-bag-48.png";
import supportIcon from "../../assest/images/icons8-online-support-48.png";
import insuranceIcon from "../../assest/images/icons8-warranty-48.png";
import trackIcon from "../../assest/images/icons8-order-48.png";
import bookmarkIcon from "../../assest/images/icons8-bookmark-48.png";
import next from "../../assest/images/next-button.png";
import back from "../../assest/images/back-button.png";
import { useRef } from "react";

export default function toolbar() {
  const [angel, setAngel] = useState(0);
  const [item, setItem] = useState(null);
  const initialState = `${angel}deg`;

  useEffect(() => {
    window.document.documentElement.style.setProperty("--r", initialState);
    x();
  }, [angel]);
  useEffect(() => {
    console.log(item);
  }, [item]);
  const x = () => {
    let num = angel / 360;
    let decimal = Number((num - Math.floor(num)).toFixed(1)) * 10;
    setItem(decimal);
  };
  return (
    <>
      <div className={styles.toolbar}>
        <img
          id={styles.i1}
          className={
            item !== 3
              ? styles.toolbarItem
              : `${styles.toolbarItem} ${styles.active}`
          }
          src={uesrIcon}
          alt="userIcon"
        />

        <img
          id={styles.i2}
          className={
            item !== 1
              ? styles.toolbarItem
              : `${styles.toolbarItem} ${styles.active}`
          }
          src={loginIcon}
          alt="loginIcon"
        />

        <img
          id={styles.i3}
          className={
            item !== 0
              ? styles.toolbarItem
              : `${styles.toolbarItem} ${styles.active}`
          }
          src={homeIcon}
          alt="homeIcon"
        />

        <img
          id={styles.i4}
          className={
            item !== 9
              ? styles.toolbarItem
              : `${styles.toolbarItem} ${styles.active}`
          }
          src={shCIcon}
          alt="shCIcon"
        />

        <img
          id={styles.i5}
          className={
            item !== 8
              ? styles.toolbarItem
              : `${styles.toolbarItem} ${styles.active}`
          }
          src={supportIcon}
          alt="supportIcon"
        />
        <img
          id={styles.i6}
          className={
            item !== 6
              ? styles.toolbarItem
              : `${styles.toolbarItem} ${styles.active}`
          }
          src={insuranceIcon}
          alt="insuranceIcon"
        />

        <img
          id={styles.i7}
          className={
            item !== 5
              ? styles.toolbarItem
              : `${styles.toolbarItem} ${styles.active}`
          }
          src={trackIcon}
          alt="trackIcon"
        />

        <img
          id={styles.i8}
          className={
            item !== 4
              ? styles.toolbarItem
              : `${styles.toolbarItem} ${styles.active}`
          }
          src={bookmarkIcon}
          alt="bookmarkIcon"
        />

        <div className={styles.centerCircle}></div>
      </div>
      <button
        className={styles.nextB}
        onClick={() => {
          setAngel(angel - 45);
        }}
      >
        <img src={next} alt="" />
      </button>
      <button
        className={styles.backB}
        onClick={() => {
          setAngel(angel + 45);
        }}
      >
        <img src={back} alt="" />
      </button>
      <p className={styles.title}>
        {item === 0
          ? "خانه"
          : item === 1
          ? "ورود"
          : item === 3
          ? "پروفایل"
          : item === 4
          ? "مورد علاقه"
          : item === 5
          ? "پیگیری"
          : item === 6
          ? "گارانتی"
          : item === 8
          ? "پشتیبانی"
          : item === 9
          ? "سبد خرید"
          : ""}
      </p>
    </>*/
