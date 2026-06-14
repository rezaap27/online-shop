import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import style from "./searchResult.module.css";
import { useSelector } from "react-redux";
import { selectAllItems } from "../../redux/features/allItemsSlice";
import { useNavigate, Link } from "react-router-dom";

export default function SearchResult() {
  const resuleRef = useRef(null);
  const resultMVRef = useRef(null);

  const state = useSelector(selectAllItems) || [];
  const navigate = useNavigate();

  const [searchValue, setSearchValue] = useState("");
  const [matchedPost, setMatchedPost] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 751);
  const [scrollDirection, setScrollDirection] = useState(null);

  // Extract unique titles once (better performance)
  const allTitle = useMemo(() => {
    const titles = [];
    const seen = new Set();

    state.forEach((item) => {
      if (item?.title && !seen.has(item.title)) {
        seen.add(item.title);
        titles.push({ title: item.title, id: item.id });
      }
    });
    return titles;
  }, [state]);

  // Handle search
  const handleSearch = useCallback(
    (input) => {
      setSearchValue(input);

      if (!input || input.trim() === "") {
        setMatchedPost([]);
        return;
      }

      const lowerInput = input.toLowerCase();
      const match = [];

      allTitle.forEach((item) => {
        if (item.title.toLowerCase().includes(lowerInput)) {
          match.push(item.id);
        }
      });

      setMatchedPost(match);
    },
    [allTitle],
  );

  // Scroll direction
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateScrollDirection = () => {
      const scrollY = window.scrollY;
      const direction = scrollY > lastScrollY ? "down" : "up";

      if (
        direction !== scrollDirection &&
        Math.abs(scrollY - lastScrollY) > 5
      ) {
        setScrollDirection(direction);
      }
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };

    window.addEventListener("scroll", updateScrollDirection);
    return () => window.removeEventListener("scroll", updateScrollDirection);
  }, [scrollDirection]);

  // Mobile resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (resuleRef.current && !resuleRef.current.contains(event.target)) {
        setMatchedPost([]);
        setSearchValue("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Submit search
  const handleSearchSubmit = () => {
    if (matchedPost.length > 0) {
      navigate("/search", { state: matchedPost });
    }
    setMatchedPost([]);
    setSearchValue("");
  };

  const filteredItems = state.filter((item) => matchedPost.includes(item.id));

  return (
    <>
      {/* Desktop Version */}
      <div className={style.searchbar}>
        <div
          ref={resuleRef}
          className={style.searchResult}
          style={isMobile ? { display: "none" } : {}}
        >
          <div className={style.searchLine}>
            <input
              className={style.searchInput}
              value={searchValue}
              onChange={(e) => handleSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
              placeholder="جستجو"
            />
            <button className={style.searchButtom} onClick={handleSearchSubmit}>
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>

          <div className={style.matchedItems}>
            {filteredItems.map((item) => (
              <Link
                key={item.id}
                className={style.matchedItem}
                to="/product"
                state={{ item }}
              >
                <p className={style.title}>{item.title}</p>
                <img
                  className={style.image}
                  src={item.images?.[0]?.image}
                  alt={item.title}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div
        className={style.searchbarMobieVersion}
        style={!isMobile ? { display: "none" } : {}}
      >
        <div
          onClick={() => resultMVRef.current?.classList.add(style.activeMV)}
          className={style.searchMenu}
        >
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>

        <div
          ref={resultMVRef}
          className={style.searchResultMV}
          style={
            scrollDirection === "down" ? { transform: "translateY(150px)" } : {}
          }
        >
          <div
            onClick={() =>
              resultMVRef.current?.classList.remove(style.activeMV)
            }
            className={style.closeMenu}
          >
            <i className="fa-solid fa-xmark"></i>
          </div>

          <input
            className={style.searchInputMV}
            value={searchValue}
            onChange={(e) => handleSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
            placeholder="جستجو"
          />

          <div className={style.matchedItemsMV}>
            {filteredItems.map((item) => (
              <Link
                key={item.id}
                className={style.matchedItemMV}
                to="/product"
                state={{ item }}
              >
                <p className={style.title}>{item.title}</p>
                <img
                  className={style.image}
                  src={item.images?.[0]?.image}
                  alt={item.title}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
