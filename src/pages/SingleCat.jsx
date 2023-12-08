import React from "react";
import Navbar from "../components/navbar/Navbar";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import Posts from "../components/posts/Posts";

export default function SingleCat() {
  return (
    <>
      <Navbar login={true}/>
      <Header  logo={true} searchBar={true} keyword="story"  />
      <Posts category="game" />
      <Footer />
    </>
  );
}
