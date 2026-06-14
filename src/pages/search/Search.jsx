import React, { useEffect, useState } from "react";
import {  selectAllItems } from "../../redux/features/allItemsSlice";
import { useSelector } from "../../../node_modules/react-redux/es/exports";
import style from "./search.module.css";
import Post from "../../components/post/Post";
import { useDispatch } from "react-redux";
import { useLocation } from "../../../node_modules/react-router/dist/index";

export default function Search() {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const props = useLocation();
  const items = useSelector(selectAllItems);
  useEffect(() => {
    const newData = [];
    items.map((item, index) => {
      if (props.state && props.state.includes(item.id)) {
        newData.push(item);
      }
    });
    setData(newData);
  }, [props.state]);
  const [currentPage, setCurrentPage] = useState(1);
  function DataWithPagination() {

    const allData = data;

    const itemsPerPage = 10; 
    const totalPages = Math.ceil(allData.length / itemsPerPage);

 
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = allData.slice(indexOfFirstItem, indexOfLastItem);


    const getPageNumbers = () => {
      const pages = [];
      if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);

        if (currentPage > 4) pages.push("...");

        let start = Math.max(2, currentPage - 1);
        let end = Math.min(totalPages - 1, currentPage + 1);

        for (let i = start; i <= end; i++) pages.push(i);

        if (currentPage < totalPages - 3) pages.push("...");
        if (totalPages > 1) pages.push(totalPages);
      }
      return pages;
    };

    return (
      <div>
        <h2 className={style.pagationNote}>
          لیست محصولات (صفحه {currentPage} از {totalPages})
        </h2>

        <div className={style.posts}>
          {currentItems.map((item, index) => (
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
          ))}
        </div>

        <div className={style.paginationContainer}>
          <button
            className={style.paginationBtn}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            صفحه قبلی
          </button>

          {getPageNumbers().map((page, index) =>
            page === "..." ? (
              <span key={index} className={style.paginationEllipsis}>
                ...
              </span>
            ) : (
              <button
                key={index}
                className={`${style.paginationBtn} ${currentPage === page ? style.active : ""}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ),
          )}

          <button
            className={style.paginationBtn}
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            صفحه بعدی
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className={style.search}>
      <div className={style.posts}>
        {props.state && props.state.length > 1 ? (
          DataWithPagination()
        ) : (
          <p className={style.empty}>چیزی پیدا نشد</p>
        )}
      </div>
    </div>
  );
}
