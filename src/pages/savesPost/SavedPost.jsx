import React, { useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import { selectAllItems } from "../../redux/features/allItemsSlice";
import {
  changeUsers,
  currentUser,
  manageSavedPosts,
  savedPosts,
} from "../../redux/features/userProfileSlice";

import style from "./savedPost.module.css";
import img from "../../assest/images/pexels-pixabay-161053.jpg";

export default function SavedPost() {
  const dispatch = useDispatch();

  const allItems = useSelector(selectAllItems) || [];
  const savedPostIds = useSelector(savedPosts) || [];
  const thisUser = useSelector(currentUser);

  // Filter saved posts using useMemo (more efficient)
  const savedProducts = useMemo(() => {
    if (!allItems.length || !savedPostIds.length) return [];

    return allItems.filter((post) => savedPostIds.includes(post.id));
  }, [allItems, savedPostIds]);

  const handleRemove = async (id) => {
    let newSavedPost;
    newSavedPost = savedPostIds.filter((post) => post !== id);
    let newProfile = { ...thisUser, savedPosts: newSavedPost };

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
  if (allItems.length === 0) {
    return (
      <div className={style.savedPost}>
        <img src={img} alt="" />
        <div className={style.topbar}>ذخیره شده ها</div>
        <div className={style.loading}>در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className={style.savedPost}>
      <img src={img} alt="" />
      <div className={style.topbar}>ذخیره شده ها ({savedProducts.length})</div>

      <div className={style.posts}>
        {savedProducts.length > 0 ? (
          savedProducts.map((item) => (
            <div key={item.id} className={style.postWrapper}>
              <div className={style.imageWrapper}>
                <img
                  className={style.postImg}
                  src={item.images?.[0]?.image}
                  alt={item.title}
                />
              </div>

              <div className={style.title}>
                <Link className={style.link} to="/product" state={{ item }}>
                  {item.title}
                </Link>
              </div>

              <button
                onClick={() => handleRemove(item.id)}
                className={style.removeButton}
              >
                <i className="fa-solid fa-trash-can"></i>
                حذف از ذخیره شده ها
              </button>
            </div>
          ))
        ) : (
          <div className={style.emptyState}>
            <p className={style.notice}>هنوز هیچ محصولی ذخیره نکرده‌اید</p>
          </div>
        )}
      </div>
    </div>
  );
}
