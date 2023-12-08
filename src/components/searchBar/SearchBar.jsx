import React from "react";
import style from "./searchbar.module.css";
import searchIcon from "../../assest/icons/icons8-search-64.png";
export default function SearchBar(props) {
  return (
    <div className={style.searchBar}>
      <p>search for your {props.keyword}</p>
      <div>
      <input
        className={style.searchInput}
        type="search"
        placeholder="search here ..."
      />
      <button type="submit">
        <img className={style.searchIcon} src={searchIcon} alt="" />
      </button>
      </div>
    </div>
  );
}
