import style from "./singleCat.module.css";
import Logo from "../../components/logo/Logo";
import React, { useState, useEffect, useRef, useMemo } from "react";
import ReactPaginate from "react-paginate";
import next from "../../assest/icons/icons8-right-67.png";
import back from "../../assest/icons/icons8-left-67.png";
import Post from "../../components/post/Post";
import Ad from "../../components/ad/Ad";
import Footer from "../../components/footer/Footer";
import { useLocation } from "react-router-dom";
import { MultiThumbRange } from "@zendeskgarden/react-forms";
import { selectAllItems } from "../../redux/features/allItemsSlice";
import { useSelector } from "react-redux";

export default function SingleCat() {
  const location = useLocation();
  const [state, setState] = useState(location.state);
  const Data = useSelector(selectAllItems);

  // Filter states
  const [minVal, setMinVal] = useState(0);
  const [maxVal, setMaxVal] = useState(15000000);
  const [selectedOption, setSelectedOption] = useState(null);

  const priceRef = useRef(null);
  const [pagination, setPagination] = useState({
    offset: 0,
    numberPerPage: 12,
    pageCount: 0,
    currentData: [],
  });

  // Get original category data 
  const categoryData = useMemo(() => {
    if (state?.title) {
      return Data.filter((item) => item.category === state.title);
    }
    return [];
  }, [Data, state?.title]);

  // Apply all filters to the original category data
  const filteredData = useMemo(() => {
    let result = [...categoryData];

    // 1. Apply price filter
    result = result.filter((item) => {
      if (item.colors && item.colors.length > 0) {
        const price = item.colors[0].price;
        return price >= minVal && price <= maxVal;
      }
      return false;
    });

    // 2. Apply additional filters (most score, best selling, etc.)
    switch (selectedOption) {
      case "بیشترین نمره":
        result = result.filter((post) => post.colors?.[0]?.rate >= 40);
        break;

      case "پرفروش ترین":
        result = result.filter((post) => post.colors?.[0]?.sale >= 2500);
        break;

      case "موجود":
        result = result.filter((post) => post.colors?.[0]?.inventory > 0);
        break;

      case "ارزانترین":
        result.sort(
          (a, b) => (a.colors?.[0]?.price || 0) - (b.colors?.[0]?.price || 0),
        );
        break;

      case "گرانترین":
        result.sort(
          (a, b) => (b.colors?.[0]?.price || 0) - (a.colors?.[0]?.price || 0),
        );
        break;

      default:
        // No additional filtering
        break;
    }

    return result;
  }, [categoryData, minVal, maxVal, selectedOption]);

  // Update pagination when filtered data changes
  useEffect(() => {
    const pageCount = Math.ceil(filteredData.length / pagination.numberPerPage);
    const currentData = filteredData.slice(
      pagination.offset,
      pagination.offset + pagination.numberPerPage,
    );

    setPagination((prev) => ({
      ...prev,
      pageCount,
      currentData,
    }));
  }, [filteredData, pagination.offset, pagination.numberPerPage]);

  // Reset offset when filters change
  useEffect(() => {
    setPagination((prev) => ({ ...prev, offset: 0 }));
  }, [minVal, maxVal, selectedOption]);

  // Handle select change
  const handleSelectChange = (e) => {
    const value = e.target.value;
    if (value === "ارزانترین") {
      setSelectedOption("ارزانترین");
    } else if (value === "گرانترین") {
      setSelectedOption("گرانترین");
    } else {
      setSelectedOption(value);
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedOption(null);
    setMinVal(0);
    setMaxVal(15000000);
    if (priceRef.current) {
      priceRef.current.value = "قیمت";
    }
    setPagination((prev) => ({ ...prev, offset: 0 }));
  };

  const handlePageClick = (event) => {
    const selected = event.selected;
    const offset = selected * pagination.numberPerPage;
    setPagination((prev) => ({ ...prev, offset }));
  };

  // Update state when location changes
  useEffect(() => {
    if (location.state) {
      setState(location.state);
      // Reset all filters when category changes
      resetFilters();
    }
  }, [location]);

  const posts = () => {
    if (pagination.currentData && pagination.currentData.length > 0) {
      return pagination.currentData.map((item) => (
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
      ));
    }
    return <div className={style.noResults}>محصولی یافت نشد</div>;
  };

  // Show loading or no category selected
  if (!state?.title) {
    return <div className={style.loading}>در حال بارگذاری...</div>;
  }

  return (
    <div className={style.singleCat}>
      <Logo image={false} />
      <div className={style.title}>
        <p>{state.title}</p>
        <img src={require(`../../assest/${state.img}.jpg`)} alt="" />
      </div>

      <div className={style.filter}>
        <ul className={style.filterSection}>
          <li
            style={
              selectedOption === "موجود"
                ? { background: "aliceblue", color: "black", cursor: "pointer" }
                : { cursor: "pointer" }
            }
            onClick={() => {
              setSelectedOption((prev) => (prev === "موجود" ? null : "موجود"));
            }}
          >
            موجود
          </li>

          <li
            style={
              selectedOption === "بیشترین نمره"
                ? { background: "aliceblue", color: "black", cursor: "pointer" }
                : { cursor: "pointer" }
            }
            onClick={() => {
              setSelectedOption((prev) =>
                prev === "بیشترین نمره" ? null : "بیشترین نمره",
              );
            }}
          >
            بیشترین نمره
          </li>

          <li
            style={
              selectedOption === "پرفروش ترین"
                ? { background: "aliceblue", color: "black", cursor: "pointer" }
                : { cursor: "pointer" }
            }
            onClick={() => {
              setSelectedOption((prev) =>
                prev === "پرفروش ترین" ? null : "پرفروش ترین",
              );
            }}
          >
            پرفروش ترین
          </li>

          <select
            className={style.priceFilter}
            ref={priceRef}
            defaultValue="قیمت"
            onChange={handleSelectChange}
          >
            <option className={style.dropDownOption} value="قیمت">
              قیمت
            </option>
            <option className={style.dropDownOption} value="ارزانترین">
              ارزانترین
            </option>
            <option className={style.dropDownOption} value="گرانترین">
              گرانترین
            </option>
          </select>

          <li
            id={style.removeFilter}
            onClick={resetFilters}
            style={{ cursor: "pointer" }}
          >
            حذف فیلتر
          </li>
        </ul>

        <div className={style.priceRange}>
          <p className={style.hint}>
            قیمت بین {minVal.toLocaleString()} تا {maxVal.toLocaleString()}{" "}
            تومان
          </p>
          <MultiThumbRange
            className={style.range}
            minValue={minVal}
            min={0}
            max={15000000}
            maxValue={maxVal}
            onChange={({ minValue, maxValue }) => {
              setMinVal(minValue);
              setMaxVal(maxValue);
            }}
          />
        </div>
      </div>

      <div className={style.posts}>{posts()}</div>

      {pagination.pageCount > 1 && (
        <ReactPaginate
          previousLabel={<img src={back} alt="Previous" />}
          previousClassName={style.icon}
          pageClassName={style.pageNumber}
          nextClassName={style.icon}
          nextLabel={<img src={next} alt="Next" />}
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
      )}

      <Ad />
      <Footer />
    </div>
  );
}
