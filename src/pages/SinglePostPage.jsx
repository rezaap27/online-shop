import React from "react";
import Navbar from "../components/navbar/Navbar";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import Post from "../components/singlePost/SinglePost";

export default function SinglePost() {
  return (
    <div>
      <Navbar login={true} />
      <Header logo={false} searchBar={false} keyword="story" />
      <Post />
      <Footer />
    </div>
  );
}
