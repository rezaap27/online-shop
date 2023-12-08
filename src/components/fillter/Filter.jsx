import React from "react";
import style from "./filter.module.css";
import { useRef } from "react";
export default function Filter() {
  const cart1 = useRef(null);
  const cart2 = useRef(null);
  const cart3 = useRef(null);

  return (
    <div className={style.filter}>
      <div className={style.svg}>
        <svg
          width="100%"
          height="auto"
          viewBox="0 0 900 133"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 88L10.7 80C21.3 72 42.7 56 64.2 49.2C85.7 42.3 107.3 44.7 128.8 61.2C150.3 77.7 171.7 108.3 193 107.3C214.3 106.3 235.7 73.7 257 69.8C278.3 66 299.7 91 321.2 106.3C342.7 121.7 364.3 127.3 385.8 129.3C407.3 131.3 428.7 129.7 450 119.3C471.3 109 492.7 90 514.2 76.7C535.7 63.3 557.3 55.7 578.8 53C600.3 50.3 621.7 52.7 643 63C664.3 73.3 685.7 91.7 707 102.8C728.3 114 749.7 118 771.2 121C792.7 124 814.3 126 835.8 127.8C857.3 129.7 878.7 131.3 889.3 132.2L900 133V0H889.3C878.7 0 857.3 0 835.8 0C814.3 0 792.7 0 771.2 0C749.7 0 728.3 0 707 0C685.7 0 664.3 0 643 0C621.7 0 600.3 0 578.8 0C557.3 0 535.7 0 514.2 0C492.7 0 471.3 0 450 0C428.7 0 407.3 0 385.8 0C364.3 0 342.7 0 321.2 0C299.7 0 278.3 0 257 0C235.7 0 214.3 0 193 0C171.7 0 150.3 0 128.8 0C107.3 0 85.7 0 64.2 0C42.7 0 21.3 0 10.7 0H0V88Z"
            fill="url(#paint0_linear_154_572)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_154_572"
              x1="450"
              y1="0"
              x2="450"
              y2="133"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stop-color="rgba(36,36,36,0.1)" />
              <stop offset="0.704424" stop-color="#FF9E0C" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className={style.carts}>
        <div
          ref={cart1}
          onMouseEnter={() => {
            cart3.current.classList.add(style.hover);
            cart2.current.classList.add(style.hover);
          }}
          onMouseLeave={() => {
            cart3.current.classList.remove(style.hover);
            cart2.current.classList.remove(style.hover);
          }}
          className={style.section}
        >
          <div className={style.text}>
            The
            <br />
            newest
            <br />
            post
          </div>
        </div>
        <div
          ref={cart2}
          onMouseEnter={() => {
            cart1.current.classList.add(style.hover);
            cart3.current.classList.add(style.hover);
          }}
          onMouseLeave={() => {
            cart1.current.classList.remove(style.hover);
            cart3.current.classList.remove(style.hover);
          }}
          className={style.section}
        >
          <div className={style.text}>
            Most
            <br />
            visited
            <br />
            post
          </div>
        </div>
        <div
          ref={cart3}
          onMouseEnter={() => {
            cart1.current.classList.add(style.hover);
            cart2.current.classList.add(style.hover);
          }}
          onMouseLeave={() => {
            cart1.current.classList.remove(style.hover);
            cart2.current.classList.remove(style.hover);
          }}
          className={style.section}
        >
          <div className={style.text}>
            Most
            <br />
            liked
            <br />
            post
          </div>
        </div>
      </div>
    </div>
  );
}
