import React from "react";
import Navbar from "../components/navbar/Navbar";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import CategoryList from "../components/categoryList/CategoryList";

export default function Categories() {
  return (
    <>
      <Navbar login={true} />
      <Header  logo={true} searchBar={true} keyword="story"  />
      <CategoryList />
      <Footer />
    </>
  );
}
