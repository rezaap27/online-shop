import React from "react";
import style from "./posts.module.css";
import { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";
import { faker } from "https://cdn.skypack.dev/@faker-js/faker";
import back from "../../assest/icons/icons8-left-64.png";
import next from "../../assest/icons/icons8-forward-button-64.png";
import Post from "../post/Post";

export default function Posts(props) {
  const [pagination, setPagination] = useState({
    data: new Array(1000).fill().map((value, index) => ({
      id: index,
      title: faker.lorem.words(5),
      body: faker.lorem.sentences(8),
    })),
    offset: 0,
    numberPerPage: 5,
    pageCount: 0,
  });
  useEffect(() => {
    setPagination((prevState) => ({
      ...prevState,
      pageCount: prevState.data.length / prevState.numberPerPage,
      currentData: prevState.data.slice(
        pagination.offset,
        pagination.offset + pagination.numberPerPage
      ),
    }));
  }, [pagination.numberPerPage, pagination.offset]);
  const handlePageClick = (event) => {
    const selected = event.selected;
    const offset = selected * pagination.numberPerPage;
    setPagination({ ...pagination, offset });
  };
  return (
    <div className={style.posts}>
      <svg
        className={style.svg}
        width="100%"
        height="auto"
        viewBox="0 0 900 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 57.7682L10.7 57.9264C21.3 58.0056 42.7 58.3221 64.2 66.7104C85.7 75.1777 107.3 91.796 128.8 103.508C150.3 115.299 171.7 122.104 193 115.536C214.3 108.968 235.7 88.868 257 77.9474C278.3 67.0269 299.7 65.1277 321.2 70.2714C342.7 75.4151 364.3 87.6019 385.8 87.681C407.3 87.8393 428.7 75.9691 450 69.0053C471.3 61.9623 492.7 59.9048 514.2 67.8974C535.7 75.9691 557.3 94.17 578.8 97.4937C600.3 100.738 621.7 89.1845 643 84.4365C664.3 79.6884 685.7 81.7459 707 91.0046C728.3 100.263 749.7 116.565 771.2 119.493C792.7 122.421 814.3 111.817 835.8 109.364C857.3 106.832 878.7 112.371 889.3 115.141L900 117.91V0H889.3C878.7 0 857.3 0 835.8 0C814.3 0 792.7 0 771.2 0C749.7 0 728.3 0 707 0C685.7 0 664.3 0 643 0C621.7 0 600.3 0 578.8 0C557.3 0 535.7 0 514.2 0C492.7 0 471.3 0 450 0C428.7 0 407.3 0 385.8 0C364.3 0 342.7 0 321.2 0C299.7 0 278.3 0 257 0C235.7 0 214.3 0 193 0C171.7 0 150.3 0 128.8 0C107.3 0 85.7 0 64.2 0C42.7 0 21.3 0 10.7 0H0V57.7682Z"
          fill="url(#paint0_linear_157_549)"
        />
        <defs>
          <linearGradient
            id="paint0_linear_157_549"
            x1="450"
            y1="0"
            x2="450"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stop-color="rgba(36,36,36,0.1)" />
            <stop offset="1.5" stop-color="#FF7A00" />
          </linearGradient>
        </defs>
      </svg>
      <div className={style.categoryName}>{props.category}</div>
      <div className={style.postList}>
        {pagination.currentData &&
          pagination.currentData.map((item, index) => (
            <Post key={item.id} title={item.title} />
          ))}
      </div>

      <ReactPaginate
        previousLabel={<img src={back} />}
        previousClassName={style.icon}
        pageClassName={style.pageNumber}
        nextClassName={style.icon}
        nextLabel={<img src={next} />}
        breakLabel={"..."}
        pageCount={pagination.pageCount}
        marginPagesDisplayed={1}
        pageRangeDisplayed={3}
        onPageChange={handlePageClick}
        containerClassName={style.pagination}
        activeClassName={style.active}
        breakClassName={style.break}
        disabledClassName={style.disabled}
      />
    </div>
  );
}
