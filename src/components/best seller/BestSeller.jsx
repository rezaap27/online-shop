import React, { useState, useEffect } from "react";
import style from "./bestSeller.module.css";
import Ad from "../ad/Ad";
import Post from "../post/Post";
import { selectAllItems } from "../../redux/features/allItemsSlice";
import { useSelector } from "react-redux";

export default function BestSeller() {

  const Data = useSelector(selectAllItems) || [];
  const [data, setData] = useState(
    Data && Data.filter((item) => item.colors[0].sale > 2000).slice(0, 10)
  );
  useEffect(() => {
    setData(Data.filter((item) => item.colors[0].sale > 2000).slice(0, 10));
  }, [Data]);
  return (
    <div className={style.bS}>
      <div className={style.topbar}>محصولات پرفروش هفته</div>
      <div className={style.offers}>
        {data.map((item, index) => {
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
        })}
      </div>
      <Ad />
    </div>
  );
}
