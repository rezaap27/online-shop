import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Homepage from "./pages/Home";
import Profile from "./pages/profile/Profile";
import Categories from "./pages/Categories";
import SingleCat from "./pages/SingleCat";
import Faker from "./Faker";
import SinglePost from "./pages/SinglePostPage";
import Fro from "./Fro";
import Write from "./components/write/Write";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import Pr from "./components/passRecovery/Pr";
import CP from "./pages/controlPanel/CP";
function App() {
  return (
    <Routes>
      <Route exact path="/" element={<Homepage />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/singleCat" element={<SingleCat />} />
      <Route path="/singlePost" element={<SinglePost />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/recovery" element={<Pr />} />
      <Route path="/control" element={<CP />} />
    </Routes>
  );
}
export default App;
