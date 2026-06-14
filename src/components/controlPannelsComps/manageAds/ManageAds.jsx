import style from "./manageAds.module.css";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "../../../../node_modules/react-redux/es/exports";
import { useNavigate } from "../../../../node_modules/react-router/dist/index";
import { allAds, manageAds } from "../../../redux/features/adsSlice";

export default function ManageAds() {
  const dispatch = useDispatch();
  const adsState = useSelector(allAds);
  useEffect(() => {
    setAds(adsState);
  }, [adsState]);
  const [ads, setAds] = useState([]);
  const [link, setLink] = useState("");
  const [image, setImage] = useState(null);

  return (
    <div className={style.manageAdsWrapper}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setAds((prevArr) => [...prevArr, { image: image, link: link }]);
          setImage(null);
          setLink("");
        }}
        className={style.adForm}
      >
        <title>
          عکس تبلیغ را انتخاب کنید
          <input
            type="file"
            onChange={(e) => {
              setImage(URL.createObjectURL(e.target.files[0]));
            }}
            name=""
            id=""
            required
          />
        </title>
        <title>
          لینک مربوط به تبلیغ را وارد کنید
          <input
            type="text"
            onChange={(e) => {
              setLink(e.target.value);
            }}
            value={link}
            required
          />
        </title>
        <button
          disabled={(link && image) || ads.length == 5 ? false : true}
          style={link && image ? {} : { background: "gray" }}
          type="submit"
        >
          اضافه کردن
        </button>
      </form>
      <div className={style.adsPreviewWrapper}>
        {ads.map((ad, index) => {
          return (
            <div
              onClick={() => {
                setAds(ads.filter((ad, i) => i != index));
              }}
              className={style.adsPreview}
            >
              <img style={{ backgroundImage: `url(${ad.image})` }} />
              <p>{ad.link}</p>
            </div>
          );
        })}
      </div>
      <button
        onClick={() => {
          dispatch(manageAds(ads));
        }}
        className={style.lastButton}
      >
        ثبت تغییرات
      </button>
    </div>
  );
}
