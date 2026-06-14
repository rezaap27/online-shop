/*import React, { useEffect, useRef, useState } from "react";
import style from "./product.module.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import mainI from "../../assest/images/maing.jpg";
import i1 from "../../assest/images/g3.jpg";
import i3 from "../../assest/images/g2.jpg";
import i4 from "../../assest/images/g4.jpg";
import i5 from "../../assest/images/g5.jpg";
import warranty from "../../assest/icons/warranty.png";
import Post from "../../components/post/Post";
import Ad from "../../components/ad/Ad";
import left from "../../assest/icons/icons8-left-67.png";
import right from "../../assest/icons/icons8-right-67.png";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addComment,
  allItems,
  manageDisikes,
  manageLikes,
} from "../../redux/features/allItemsSlice";
import { addToShoppingList } from "../../redux/features/shoppingSlice";
import {
  addToSaved,
  removeFromSaved,
} from "../../redux/features/allItemsSlice";
import {
  manageSavedPosts,
  profile,
  savedPosts,
  username,
  userState,
} from "../../redux/features/userProfileSlice";
import { array } from "../../../node_modules/yup/index";
import { useNavigate } from "../../../node_modules/react-router/dist/index";
import CommentSection from "../../components/commentSection/CommentSection";

export default function Product() {
  const location = useLocation();
  const loggedIn = useSelector(userState);
  const savedPost = useSelector(savedPosts);
  const dispatch = useDispatch();
  const PostData = location.state.item;
  const allItem = useSelector(allItems);
  const [comments, setComments] = useState([]);
  useEffect(() => {
    allItem.map((item) => {
      PostData.id == item.id ? setComments(item.comments) : {};
    });
  }, [allItem]);
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);
  const [inventory, setInventory] = useState("");
  const [count, setCount] = useState("");
  const [id, setId] = useState("");
  const [rate, setRate] = useState("");
  const [color, setColor] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [selectedPic, setSelectedPic] = useState("");
  const [stage, setStage] = useState("معرفی");
  const navRef = useRef();

  useEffect(() => {
    setSelectedPic(PostData.images[0].image);
    setDiscount(PostData.colors[0].discount);
    setPrice(PostData.colors[0].price);
    setColor(PostData.colors[0].color);
    setInventory(PostData.colors[0].inventory);
    setId(PostData.colors[0].id);
    setRate(PostData.colors[0].rate);
  }, [PostData]);
  useEffect(() => {
    if (inventory > 0) {
      setCount(1);
    } else if (inventory === 0) {
      setCount(0);
    }
  }, [inventory]);
  const Data = useSelector(allItems);
  const [data, setData] = useState(
    Data.filter((item) => item.category === PostData.category).slice(0, 10),
  );
  useEffect(() => {
    setData(
      Data.filter((item) => item.category === PostData.category).slice(0, 10),
    );
  }, [Data]);

  const shoppingCartData = {
    price: price,
    offerPrice: (price * (100 - discount)) / 100,
    color: color,
    img: selectedPic,
    title: PostData.title,
    warranty: PostData.warranty,
    count: count,
    inventory: inventory,
    id: id,
    discount: discount,
  };
  const changeCount = (e) => {
    if (e === "up" && inventory > count) {
      setCount(count + 1);
    } else if (e === "down" && count > 1) {
      setCount(count - 1);
    }
  };
  const handleNav = (direction) => {
    if (direction === "left") {
      navRef ? (navRef.current.scrollLeft -= window.innerWidth) : null;
    } else {
      navRef ? (navRef.current.scrollLeft += window.innerWidth) : null;
    }
  };
  const posts = data.map((item, index) => {
    return (
      <Post
        key={index}
        id={item.id}
        title={item.title}
        images={item.images}
        category={item.category}
        details={item.details}
        shortDescription={item.shortDescription}
        moreDescription={item.moreDescription}
        warranty={item.warranty}
        colors={item.colors}
        comments={item.comments}
      />
    );
  });
  console.log(PostData);
  return (
    <>
      <div className={style.product}>
        <div className={style.introduction}>
          <div className={style.images}>
            <div className={style.mainImage}>
              <img src={selectedPic} alt="" />
            </div>
            <div className={style.previews}>
              {PostData.images.map((item, index) => {
                return (
                  <img
                    key={index}
                    onClick={(e) => {
                      setSelectedPic(e.target.getAttribute("src"));
                    }}
                    src={item.image}
                    alt=""
                  />
                );
              })}
            </div>
          </div>
          <div className={style.info}>
            <div className={style.fLine}>
              <p className={style.title}>{PostData.title}</p>

              <i
                style={
                  savedPost && savedPost.includes(PostData.id)
                    ? { color: "#c40000" }
                    : {}
                }
                onClick={() => {
                  if (!loggedIn) {
                    alert("you must be logged in !!!");
                  } else {
                    dispatch(manageSavedPosts(PostData.id));
                    console.log(savedPost);
                  }
                }}
                className="fa-solid fa-heart"
              ></i>
              <div className={style.inventory}>
                <p className={style.countNumber}>{inventory}</p>
                عدد موجود در انبار
              </div>
            </div>
            <div className={style.description}>
              <p className={style.descriptionTitle}>
                توضیحات کوتاه درباره محصول
              </p>
              {PostData.shortDescription}
            </div>
            <div className={style.warranty}>
              <p className={style.warrantyTitle}>گارانتی محصول</p>
              <div className={style.warrantyWrapper}>
                <div className={style.TandI}>
                  {PostData.warranty ? PostData.warranty : "بدون گارانتی"}
                  <img
                    style={!PostData.warranty ? { display: "none" } : {}}
                    className={style.icon}
                    src={warranty}
                    alt=""
                  />
                </div>
                <div className={style.rate}>
                  {rate * 2}% کاربران این محصول را پسندیده اند{" "}
                </div>
              </div>
            </div>
            <form className={style.colorSection} action="">
              <input value={color} type="color" disabled />
              <div className={style.labels}>
                {" "}
                {PostData.colors.map((item, index) => {
                  return (
                    <div key={index}>
                      <label
                        style={
                          color === item.color
                            ? {
                                background: item.color,
                                border: "2px solid aqua",
                                boxShadow:
                                  " 0 0 0 3px #001829 inset , 0 0 2px aqua",
                              }
                            : { background: item.color }
                        }
                        className={style.label}
                        htmlFor={index}
                      ></label>
                      <input
                        onChange={(e) => {
                          setColor(e.target.value);
                          setPrice(item.price);
                          setInventory(item.inventory);
                          setId(item.id);
                          setDiscount(item.discount);
                          setRate(item.rate);
                        }}
                        type="radio"
                        name="color"
                        id={index}
                        value={item.color}
                      />
                    </div>
                  );
                })}
              </div>
            </form>

            <div className={style.shopping}>
              <div className={style.price}>
                <div className={style.toman}>
                  تو
                  <br />
                  من
                </div>
                <div
                  style={!discount ? { display: "none" } : {}}
                  className={style.toman2}
                >
                  تو
                  <br />
                  من
                </div>
                <p className={style.discount}>
                  {discount ? price.toLocaleString() : ""}
                </p>
                <div className={style.number}>
                  {discount
                    ? ((price * (100 - discount)) / 100).toLocaleString()
                    : price.toLocaleString()}
                </div>
              </div>
              <div className={style.condition}>
                <div className={style.count}>
                  <i
                    onClick={() => changeCount("up")}
                    className={`fa-solid fa-plus ${style.up}`}
                  ></i>
                  <p className={style.number2}>{count}</p>
                  <i
                    onClick={() => changeCount("down")}
                    className={`fa-solid fa-minus ${style.down}`}
                  ></i>
                </div>
                <button
                  onClick={() => {
                    dispatch(addToShoppingList(shoppingCartData));
                  }}
                  className={style.addToShop}
                >
                  افزودن به سبد خرید
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className={style.details}>
          <div className={style.optionsList}>
            <ul className={style.options}>
              <li>
                <label
                  style={stage === "معرفی" ? { background: "#ff5f54" } : {}}
                  className={style.option}
                  htmlFor="معرفی"
                >
                  معرفی
                </label>
              </li>
              <li>
                <label
                  style={stage === "مشخصات" ? { background: "#ff5f54" } : {}}
                  className={style.option}
                  htmlFor="مشخصات"
                >
                  مشخصات
                </label>
              </li>
              <li>
                <label
                  className={style.option}
                  style={
                    stage === "نظرات" ? { backgroundColor: "#ff5f54" } : {}
                  }
                  htmlFor="نظرات"
                >
                  نظرات
                </label>
              </li>
            </ul>
            <form action="">
              <input
                onChange={(e) => {
                  setStage(e.target.value);
                }}
                type="radio"
                name="stage"
                id="معرفی"
                value="معرفی"
              />
              <input
                onChange={(e) => {
                  setStage(e.target.value);
                }}
                type="radio"
                name="stage"
                id="مشخصات"
                value="مشخصات"
              />
              <input
                onChange={(e) => {
                  setStage(e.target.value);
                }}
                type="radio"
                name="stage"
                id="نظرات"
                value="نظرات"
              />
            </form>
          </div>
          <div
            style={stage !== "معرفی" ? { display: "none" } : {}}
            className={style.introductionSection}
          >
            <p className={style.furtherInformationTitle}>اطلاعات تکمیلی</p>
            <p className={style.furtherInformation}>
              {PostData.moreDescription}
            </p>
          </div>
          <div
            style={stage !== "مشخصات" ? { display: "none" } : {}}
            className={style.specificationsSection}
          >
            <p className={style.specificationsSectionTitle}>
              مشخصات کامل محصول
            </p>
            {PostData.details.map((detail, index) => {
              return (
                <div key={index} className={style.singleInfo}>
                  <div className={style.singleTitle}>{detail.option}</div>
                  <div className={style.singleExplanation}>
                    {detail.explain}
                  </div>
                </div>
              );
            })}
          </div>
          <div
            style={stage !== "نظرات" ? { display: "none" } : {}}
            className={style.commentsSection}
          >
            <CommentSection
              state={{ PostData: PostData, comments: comments }}
            />
          </div>
        </div>
        <div className={style.suggestion}>
          <p>ممکن است بپسندید</p>
          <div ref={navRef} className={style.posts}>
            <div className={style.postWrapper}>
              {posts[0]}
              {posts[1]}
              {posts[2]}
              {posts[3]}
            </div>
            <div className={style.postWrapper}>
              {posts[4]}
              {posts[5]}
              {posts[6]}
              {posts[7]}
            </div>
            <img
              className={style.leftIcon}
              onClick={() => handleNav("left")}
              src={left}
              alt=""
            />
            <img
              className={style.rightIcon}
              onClick={() => handleNav("right")}
              src={right}
              alt=""
            />
          </div>
        </div>
        <Ad />
      </div>
    </>
  );
}*/
import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import checkmarkAnimation from "../../assest/gif/0870dea4-1176-11ee-9970-07d98c886e0d.json";

import style from "./product.module.css";
import Post from "../../components/post/Post";
import Ad from "../../components/ad/Ad";
import CommentSection from "../../components/commentSection/CommentSection";
import { selectAllItems } from "../../redux/features/allItemsSlice";
import { addToShoppingList } from "../../redux/features/shoppingSlice";
import {
  savedPosts,
  isLoggedIn,
  profileApiStatus,
  currentUser,
  changeUsers,
} from "../../redux/features/userProfileSlice";
import warranty from "../../assest/icons/warranty.png";
import left from "../../assest/icons/icons8-left-67.png";
import right from "../../assest/icons/icons8-right-67.png";
import Lottie from "../../../node_modules/lottie-react/build/index";

export default function Product() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Selectors
  const loggedIn = useSelector(isLoggedIn);
  const savedPost = useSelector(savedPosts);
  const allItem = useSelector(selectAllItems);

  // Local state
  const [comments, setComments] = useState([]);
  const [inventory, setInventory] = useState("");
  const [count, setCount] = useState("");
  const [id, setId] = useState("");
  const [rate, setRate] = useState("");
  const [color, setColor] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [selectedPic, setSelectedPic] = useState("");
  const [stage, setStage] = useState("معرفی");
  const [showAnimation, setShowAnimation] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const [suggestedPosts, setSuggestedPosts] = useState([]);
  const status = useSelector(profileApiStatus);
  const thisUser = useSelector(currentUser);
  const navRef = useRef();
  const PostData = location.state?.item;
  const [postPerWrapper, setPostPerWrapper] = useState(4);
useEffect(() => {
    let timeout;

    const updatePostPerWrapper = () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            const width = window.innerWidth;
            let ppw = 4;

            if (width > 1590) ppw = 4;
            else if (width > 1190) ppw = 3;
            else if (width > 790) ppw = 2;
            else ppw = 1;

            setPostPerWrapper(ppw);
        }, 150); 
    };

    updatePostPerWrapper();
    window.addEventListener('resize', updatePostPerWrapper);

    return () => {
        clearTimeout(timeout);
        window.removeEventListener('resize', updatePostPerWrapper);
    };
}, []);
  useEffect(() => {
    if (!PostData) {
      navigate("/");
    }
  }, [PostData, navigate]);

  useEffect(() => {
    if (PostData) {
      setSelectedPic(PostData.images[0]?.image || "");
      setDiscount(PostData.colors[0]?.discount || 0);
      setPrice(PostData.colors[0]?.price || 0);
      setColor(PostData.colors[0]?.color || "");
      setInventory(PostData.colors[0]?.inventory || 0);
      setId(PostData.colors[0]?.id || "");
      setRate(PostData.colors[0]?.rate || 0);
    }
  }, [PostData]);

  useEffect(() => {
    if (allItem && PostData) {
      const foundItem = allItem.find((item) => item.id === PostData.id);
      setComments(foundItem?.comments || []);
    }
  }, [allItem, PostData]);

  useEffect(() => {
    if (inventory > 0) {
      setCount(1);
    } else if (inventory === 0) {
      setCount(0);
    }
  }, [inventory]);

  useEffect(() => {
    if (allItem && PostData) {
      const filtered = allItem
        .filter(
          (item) =>
            item.category === PostData.category && item.id !== PostData.id,
        )
        .slice(0, 8);
      setSuggestedPosts(filtered);
    }
  }, [allItem, PostData]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  const shoppingCartData = {
    price: price,
    offerPrice: discount ? (price * (100 - discount)) / 100 : price,
    color: color,
    img: selectedPic,
    title: PostData?.title,
    warranty: PostData?.warranty,
    count: count,
    inventory: inventory,
    id: id,
    discount: discount,
  };

  // Handlers
  const changeCount = (direction) => {
    if (direction === "up" && inventory > count) {
      setCount(count + 1);
    } else if (direction === "down" && count > 1) {
      setCount(count - 1);
    }
  };

  const handleNav = (direction) => {
    if (!navRef.current) return;

    let scrollAmount = window.innerWidth

    if (direction === "left") {
      navRef.current.scrollLeft -= scrollAmount;
    } else {
      navRef.current.scrollLeft += scrollAmount;
    }
  };

  const handleColorChange = (item) => {
    setColor(item.color);
    setPrice(item.price);
    setInventory(item.inventory);
    setId(item.id);
    setDiscount(item.discount);
    setRate(item.rate);
  };

  const handleAddToCart = () => {
    setShowAnimation(true);
    setAnimationKey((prev) => prev + 1);
    dispatch(addToShoppingList(shoppingCartData));
    setTimeout(() => {
      setShowAnimation(false);
    }, 5000);
  };

  const handleSavePost = async () => {
    if (!loggedIn) {
      alert("You must be logged in!");
      return;
    }
    let newSavedPost;
    if (savedPost.includes(PostData.id)) {
      newSavedPost = savedPost.filter((post) => post !== PostData.id);
    } else {
      newSavedPost = [...savedPost, PostData.id];
    }
    let newProfile = { ...thisUser, savedPosts: newSavedPost };

    console.log(savedPost, newSavedPost);
    try {
      await dispatch(
        changeUsers({ id: thisUser.id, updatedData: newProfile }),
      ).unwrap();
    } catch (error) {
      console.log(error);
    } finally {
      return;
    }
  };

  const handleStageChange = (value) => {
    setStage(value);
  };

  const renderSuggestedPosts = () => {
    console.log(postPerWrapper);
    const chunks = [];
    for (let i = 0; i < suggestedPosts.length; i += postPerWrapper) {
      chunks.push(suggestedPosts.slice(i, i + postPerWrapper));
    }
    return chunks.map((chunk, chunkIndex) => (
      <div key={chunkIndex} className={style.postWrapper}>
        {chunk.map((item) => (
          <Post
            key={item.id}
            id={item.id}
            title={item.title}
            images={item.images}
            category={item.category}
            details={item.details}
            shortDescription={item.shortDescription}
            moreDescription={item.moreDescription}
            warranty={item.warranty}
            colors={item.colors}
            comments={item.comments}
          />
        ))}
      </div>
    ));
  };
  if (!PostData) {
    return null; // or a loading spinner
  }
  return (
    <>
      <div className={style.product}>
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

        <div className={style.introduction}>
          {/* Images Section */}
          <div className={style.images}>
            <div className={style.mainImage}>
              <img src={selectedPic} alt={PostData.title} />
            </div>
            <div className={style.previews}>
              {PostData.images.map((item, index) => (
                <img
                  key={index}
                  onClick={() => setSelectedPic(item.image)}
                  src={item.image}
                  alt={`${PostData.title} - view ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className={style.info}>
            <div className={style.fLine}>
              <p className={style.title}>{PostData.title}</p>

              <div className={style.inventory}>
                <p className={style.countNumber}>{inventory}</p>
                عدد موجود در انبار
              </div>
              <i
                title="ذخیره پست"
                style={
                  savedPost?.includes(PostData.id) ? { color: "#c40000" } : {}
                }
                onClick={handleSavePost}
                className="fa-solid fa-heart"
              />
            </div>

            <div className={style.description}>
              <p className={style.descriptionTitle}>
                توضیحات کوتاه درباره محصول
              </p>
              {PostData.shortDescription}
            </div>

            <div className={style.warranty}>
              <p className={style.warrantyTitle}>گارانتی محصول</p>
              <div className={style.warrantyWrapper}>
                <div className={style.TandI}>
                  {PostData.warranty || "بدون گارانتی"}
                  {PostData.warranty && (
                    <img className={style.icon} src={warranty} alt="warranty" />
                  )}
                </div>
                <div className={style.rate}>
                  {rate * 2}% کاربران این محصول را پسندیده اند
                </div>
              </div>
            </div>

            {/* Color Selection */}
            <div className={style.colorSection}>
              <div className={style.labels}>
                {PostData.colors.map((item, index) => (
                  <div key={index}>
                    <label
                      style={
                        color === item.color
                          ? {
                              background: item.color,
                              border: "2px solid aqua",
                              boxShadow:
                                "0 0 0 3px #001829 inset, 0 0 2px aqua",
                            }
                          : { background: item.color }
                      }
                      className={style.label}
                      htmlFor={`color-${index}`}
                    />
                    <input
                      onChange={() => handleColorChange(item)}
                      type="radio"
                      name="color"
                      id={`color-${index}`}
                      value={item.color}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Shopping Section */}
            <div className={style.shopping}>
              <div className={style.price}>
                <div>
                  <div className={style.number}>
                    {discount > 0
                      ? ((price * (100 - discount)) / 100).toLocaleString()
                      : price.toLocaleString()}
                  </div>
                  <div className={style.toman}>
                    تو <br /> من
                  </div>
                </div>

                {discount > 0 && (
                  <div>
                    <div className={style.discount}>
                      {price.toLocaleString()}
                    </div>
                    <div className={style.toman2}>
                      تو <br /> من
                    </div>
                  </div>
                )}
              </div>

              <div className={style.condition}>
                <div className={style.count}>
                  <i
                    onClick={() => changeCount("up")}
                    className={`fa-solid fa-plus ${style.up}`}
                  />
                  <p className={style.number2}>{count}</p>
                  <i
                    onClick={() => changeCount("down")}
                    className={`fa-solid fa-minus ${style.down}`}
                  />
                </div>
                <button onClick={handleAddToCart} className={style.addToShop}>
                  افزودن به سبد خرید
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className={style.details}>
          <div className={style.optionsList}>
            <ul className={style.options}>
              {["معرفی", "مشخصات", "نظرات"].map((option) => (
                <li key={option}>
                  <label
                    style={stage === option ? { background: "#8d055d" } : {}}
                    className={style.option}
                    htmlFor={option}
                  >
                    {option}
                  </label>
                </li>
              ))}
            </ul>
            <div>
              {["معرفی", "مشخصات", "نظرات"].map((option) => (
                <input
                  key={option}
                  onChange={() => handleStageChange(option)}
                  type="radio"
                  name="stage"
                  id={option}
                  value={option}
                  checked={stage === option}
                />
              ))}
            </div>
          </div>

          {/* Introduction Section */}
          {stage === "معرفی" && (
            <div className={style.introductionSection}>
              <p className={style.furtherInformationTitle}>اطلاعات تکمیلی</p>
              <p className={style.furtherInformation}>
                {PostData.moreDescription}
              </p>
            </div>
          )}

          {/* Specifications Section */}
          {stage === "مشخصات" && (
            <div className={style.specificationsSection}>
              <p className={style.specificationsSectionTitle}>
                مشخصات کامل محصول
              </p>
              {PostData.details.map((detail, index) => (
                <div key={index} className={style.singleInfo}>
                  <div className={style.singleTitle}>{detail.option}</div>
                  <div className={style.singleExplanation}>
                    {detail.explain}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Comments Section */}
          {stage === "نظرات" && (
            <div className={style.commentsSection}>
              <CommentSection state={{ PostData, comments }} />
            </div>
          )}
        </div>

        {/* Suggestions Section */}
        <div className={style.suggestion}>
          <p>ممکن است بپسندید</p>
          <div ref={navRef} className={style.posts}>
            {renderSuggestedPosts()}
            <img
              className={style.leftIcon}
              onClick={() => handleNav("left")}
              src={left}
              alt="scroll left"
            />
            <img
              className={style.rightIcon}
              onClick={() => handleNav("right")}
              src={right}
              alt="scroll right"
            />
          </div>
        </div>

        <Ad />
      </div>
    </>
  );
}
