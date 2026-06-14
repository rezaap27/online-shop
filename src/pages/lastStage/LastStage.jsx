import React from "react";
import style from "./lastStage.module.css";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { fetchWrapper } from "../../fetchWrapper";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  useLocation,
  useNavigate,
} from "../../../node_modules/react-router/dist/index";
export default function LastStage() {
  return <div className={style.lastStage}>
    <div className={style.recept}>
        
    </div>
    <div className={style.userData}></div>
    <div className={style.offCode}></div>
    <div className={style.posting}></div>
    <div className={style.paying}></div>
    <div className={style.totalPrice}></div>
  </div>;
}
