import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import checkmarkAnimation from "../../assest/gif/0870dea4-1176-11ee-9970-07d98c886e0d.json";

import style from "./categories.module.css";

// Images
import mogharC from "../../assest/moghar.jpg";
import arre from "../../assest/are.jpg";
import chob from "../../assest/wood.jpg";
import daftar from "../../assest/daftar.jpg";
import gire from "../../assest/gire.jpg";
import ghalam from "../../assest/ghalam.jpg";
import rang from "../../assest/rang.jpg";
import sep from "../../assest/sepayee.jpg";
import zehi from "../../assest/zehi.jpg";
import kobe from "../../assest/kobe.jpg";
import safhe from "../../assest/safhe.jpg";
import kif from "../../assest/kif.jpg";
import miz from "../../assest/miz.jpg";
import tarash from "../../assest/tarash.jpg";
import ghaleb from "../../assest/ghaleb.jpg";
import kore from "../../assest/kore.jpg";

// Redux
import { addToShoppingList } from "../../redux/features/shoppingSlice";
import { selectAllItems } from "../../redux/features/allItemsSlice";
import Ad from "../ad/Ad";
import Logo from "../logo/Logo";
import Lottie from "../../../node_modules/lottie-react/build/index";

export default function Categories() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showAnimation, setShowAnimation] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  // Selectors
  const allItems = useSelector(selectAllItems) || [];
  const offeredPosts = useMemo(() => {
    const offers = [];

    allItems.forEach((post) => {
      post.colors?.forEach((color) => {
        if (color.discount > 1) {
          const offerPost = {
            ...post,
            colors: [{ ...color }],
          };
          offers.push(offerPost);
        }
      });
    });

    return offers;
  }, [allItems]);

  const handleAddToCart = (item) => {
    setShowAnimation(true);
    setAnimationKey((prev) => prev + 1);

    const color = item.colors[0];

    const cartData = {
      offerPrice: Math.round((color.price * (100 - color.discount)) / 100),
      price: color.price,
      color: color.color,
      img: item.images?.[0]?.image,
      title: item.title,
      warranty: item.warranty,
      count: 1,
      inventory: color.inventory,
      id: color.id,
      discount: color.discount,
    };

    dispatch(addToShoppingList(cartData));
    setTimeout(() => {
      setShowAnimation(false);
    }, 5000);
  };

  return (
    <div className={style.categories}>
      {showAnimation && (
        <div className={style.adedToCard}>
          <p>به سبد خرید اضافه شد</p>
          <div className={style.gifContainer}>
            <Lottie
              key={animationKey}
              animationData={checkmarkAnimation}
              loop={false}
              style={{ width: 60, height: 60 }}
            />
          </div>
        </div>
      )}
      <Logo image={true} />

      <div id={style.t1} className={style.topbar}>
        دسته بندی ها
      </div>

      {/* Categories Grid */}
      <div className={style.carts}>
        {/* Painting Supplies */}
        <div className={`${style.d1} ${style.cart}`}>
          <p className={style.category}>لوازم نقاشی</p>
          <CategoryTag
            title="دفترچه طراحی"
            img={daftar}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "دفترچه طراحی", img: "daftar" },
              })
            }
          />
          <CategoryTag
            title="مداد و قلم مو"
            img={ghalam}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "مداد و قلم مو", img: "ghalam" },
              })
            }
          />
          <CategoryTag
            title="رنگ و آبرنگ"
            img={rang}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "رنگ و آبرنگ", img: "rang" },
              })
            }
          />
          <CategoryTag
            title="سه پایه و پالت"
            img={sep}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "سه پایه و پالت", img: "sepayee" },
              })
            }
          />
        </div>

        {/* Music Instruments */}
        <div className={`${style.d2} ${style.cart}`}>
          <p className={style.category}>ابزار آلات موسیقی</p>
          <CategoryTag
            title="ساز زهی"
            img={zehi}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "ساز زهی", img: "zehi" },
              })
            }
          />
          <CategoryTag
            title="ساز کوبه ای و بادی"
            img={kobe}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "ساز کوبه ای و بادی", img: "kobe" },
              })
            }
          />
          <CategoryTag
            title="ساز صفحه کلید دار و الکترونیکی"
            img={safhe}
            onClick={() =>
              navigate("/singleCat", {
                state: {
                  title: "ساز صفحه کلید دار و الکترونیکی",
                  img: "safhe",
                },
              })
            }
          />
          <CategoryTag
            title="لوازم جانبی موسیقی"
            img={kif}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "لوازم جانبی موسیقی", img: "kif" },
              })
            }
          />
        </div>

        {/* Pottery */}
        <div className={`${style.d3} ${style.cart}`}>
          <p className={style.category}>سفالگری</p>
          <CategoryTag
            title="میز کار و چرخ"
            img={miz}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "میز کار و چرخ", img: "miz" },
              })
            }
          />
          <CategoryTag
            title="قالب , کاسه و الک"
            img={ghaleb}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "قالب و کاسه و الک", img: "ghaleb" },
              })
            }
          />
          <CategoryTag
            title="ابزار تراش و شکل دهنده"
            img={tarash}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "ابزار تراش", img: "tarash" },
              })
            }
          />
          <CategoryTag
            title="خاک و گل و ابزار پخت"
            img={kore}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "گل و ابزار پخت", img: "kore" },
              })
            }
          />
        </div>

        {/* Woodworking */}
        <div className={`${style.d4} ${style.cart}`}>
          <p className={style.category}>چوب بری و تراشکاری</p>
          <CategoryTag
            title="مغار و چاقو"
            img={mogharC}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "مغار و چاقو", img: "moghar" },
              })
            }
          />
          <CategoryTag
            title="چکش و اره و سوهان"
            img={arre}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "چکش و اره", img: "are" },
              })
            }
          />
          <CategoryTag
            title="گیره و جعبه ابزار"
            img={gire}
            onClick={() =>
              navigate("/singleCat", {
                state: { title: "گیره و جعبه ابزار", img: "gire" },
              })
            }
          />
          <CategoryTag
            title="چوب"
            img={chob}
            onClick={() =>
              navigate("/singleCat", { state: { title: "چوب", img: "wood" } })
            }
          />
        </div>
      </div>

      {/* Special Offers */}
      <div className={style.specialOffer}>
        <div className={style.topbar}>
          تخفیف های ویژه <span className={style.remainTime}></span>
        </div>

        <div className={style.offers}>
          {offeredPosts.map((item) => {
            const color = item.colors[0];

            return (
              <div key={color.id} className={style.offer}>
                <div
                  className={style.offerImage}
                  style={{
                    background: `url(${item.images?.[0]?.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <p className={style.title}>
                    <Link className={style.link} to="/product" state={{ item }}>
                      {item.title}
                    </Link>
                  </p>
                </div>

                <div className={style.info}>
                  <div className={style.price}>
                    <p className={style.offerPrice}>
                      {Math.round(
                        (color.price * (100 - color.discount)) / 100,
                      ).toLocaleString()}
                    </p>
                    <p className={style.toman}>
                      تو
                      <br />
                      من
                    </p>
                    <p className={style.realPrice}>
                      {color.price.toLocaleString()}
                    </p>
                  </div>

                </div>

                <p
                  onClick={() => handleAddToCart(item)}
                  className={style.addToShop}
                >
                  افزودن به سبد خرید
                </p>

                <div className={style.offerLine}>{color.discount}% off</div>
              </div>
            );
          })}

          <Ad />
        </div>
      </div>
    </div>
  );
}

// Small reusable component
function CategoryTag({ title, img, onClick }) {
  return (
    <div onClick={onClick} className={style.tag}>
      <p>{title}</p>
      <img src={img} alt={title} />
    </div>
  );
}
