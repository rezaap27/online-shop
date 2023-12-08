import React from "react";
import Header from "../components/header/Header";
import Navbar from "../components/navbar/Navbar";
import Filter from "../components/fillter/Filter";
import Categories from "../components/categoreis/Categories";
import Footer from "../components/footer/Footer";
export default function Homepage() {
  return (
    <>
      <Navbar login={true} />
      <Header logo={true} searchBar={true} keyword="story" />
      <Filter />
      <Categories />
      <Footer />
    </>
  );
}
