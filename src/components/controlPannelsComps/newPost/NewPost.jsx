import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getPosts,
  uploadPosts,
  changePosts,
  deletePosts,
  selectAllItems,
  selectPostsStatus,
} from "../../../redux/features/allItemsSlice";
import style from "./newPost.module.css";

export default function NewPost() {
  const dispatch = useDispatch();
  const items = useSelector(selectAllItems);

  // ==================== State اصلی ====================
  const [product, setProduct] = useState({
    id: items.length > 0 ? items.at(-1).id + 1 : 10001,
    category: "",
    title: "",
    shortDescription: "",
    moreDescription: "",
    warranty: "",
    images: [],
    colors: [],
    details: [],
  });

  const [currentColor, setCurrentColor] = useState({
    color: "#000000",
    price: "",
    inventory: "",
    discount: 0,
    sale: 0,
    rate: 0,
    id: "",
  });

  const [newDetail, setNewDetail] = useState({ option: "", explain: "" });
  const [error, setError] = useState("");

  // بروزرسانی id رنگ
  useEffect(() => {
    setCurrentColor((prev) => ({
      ...prev,
      id: `${product.id}-color-${Date.now()}`,
    }));
  }, [product.id]);

  // ==================== هندلرها ====================
  const handleProductChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const addImage = (e) => {
    if (product.images.length >= 5) return;
    const file = e.target.files[0];
    if (file) {
      setProduct((prev) => ({
        ...prev,
        images: [...prev.images, URL.createObjectURL(file)],
      }));
    }
  };

  const removeImage = (index) => {
    setProduct((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const addColor = () => {
    if (!currentColor.price || !currentColor.inventory) {
      setError("قیمت و موجودی رنگ الزامی است");
      return;
    }

    setProduct((prev) => ({
      ...prev,
      colors: [...prev.colors, { ...currentColor }],
    }));

    // ریست کردن فرم رنگ
    setCurrentColor({
      color: "#000000",
      price: "",
      inventory: "",
      discount: 0,
      sale: 0,
      rate: 0,
      id: "",
    });
    setError("");
  };

  const removeColor = (index) => {
    setProduct((prev) => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== index),
    }));
  };

  const addDetail = () => {
    if (!newDetail.option || !newDetail.explain) return;

    setProduct((prev) => ({
      ...prev,
      details: [...prev.details, { ...newDetail }],
    }));

    setNewDetail({ option: "", explain: "" });
  };

  const removeDetail = (index) => {
    setProduct((prev) => ({
      ...prev,
      details: prev.details.filter((_, i) => i !== index),
    }));
  };

  const isFormValid = () => {
    return (
      product.title &&
      product.category &&
      product.shortDescription &&
      product.moreDescription &&
      product.images.length >= 1 &&
      product.colors.length >= 1 &&
      product.details.length >= 1
    );
  };

  const handleSubmit = async() => {
    if (!isFormValid()) {
      setError("لطفاً تمام فیلدهای الزامی را پر کنید");
      return;
    }

   const result = await dispatch(uploadPosts(product));
    if (uploadPosts.fulfilled.match(result)) {
      alert(`Success:", ${JSON.stringify(result.payload)}`);
    }

    // ریست فرم بعد از ثبت موفق (اختیاری)
    // setProduct({ ...initialState });
  };

  return (
    <div className={style.newFormPost}>
      <h2 className={style.formTitle}>افزودن محصول جدید</h2>

      {error && <div className={style.error}>{error}</div>}

      {/* ==================== فرم اطلاعات اصلی ==================== */}
      <form className={style.form1}>
        <input
          name="title"
          placeholder="عنوان محصول"
          value={product.title}
          onChange={handleProductChange}
        />
        <input
          name="shortDescription"
          placeholder="توضیحات کوتاه"
          value={product.shortDescription}
          onChange={handleProductChange}
        />
        <textarea
          name="moreDescription"
          placeholder="معرفی کامل محصول"
          value={product.moreDescription}
          onChange={handleProductChange}
        />

        <div className={style.fileWrapper}>
          <p>عکس محصول (حداکثر ۵ عکس)</p>
          <input
            type="file"
            onChange={addImage}
            disabled={product.images.length >= 5}
          />
          <div className={style.preview}>
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="preview"
                onClick={() => removeImage(index)}
              />
            ))}
          </div>
        </div>

        <select
          name="category"
          value={product.category}
          onChange={handleProductChange}
        >
          <option value="">دسته‌بندی را انتخاب کنید</option>
          <option value="دفترچه طراحی">دفترچه طراحی</option>
          <option value="مداد و قلم مو">مداد و قلم مو</option>
          {/* بقیه گزینه‌ها */}
        </select>

        <input
          name="warranty"
          placeholder="گارانتی (اختیاری)"
          value={product.warranty}
          onChange={handleProductChange}
        />
        <div className={style.extraExplain}>
          <p>
            - گارانتی الزامی نیست و در صورت خالی گذاشتن محصول بدون گارانتی ثبت
            میشود
          </p>
          <p>- حداقل یک عکس الزامی است</p>
        </div>
      </form>

      {/* ==================== فرم رنگ‌بندی ==================== */}
      <div className={style.form2}>
        <h3 className={style.formTitle}>رنگ‌بندی محصول</h3>
        <input
          type="color"
          value={currentColor.color}
          onChange={(e) =>
            setCurrentColor((prev) => ({ ...prev, color: e.target.value }))
          }
        />
        <input
          type="number"
          placeholder="قیمت"
          value={currentColor.price}
          onChange={(e) =>
            setCurrentColor((prev) => ({ ...prev, price: e.target.value }))
          }
        />
        <input
          type="number"
          placeholder="موجودی"
          value={currentColor.inventory}
          onChange={(e) =>
            setCurrentColor((prev) => ({ ...prev, inventory: e.target.value }))
          }
        />
        <input
          type="number"
          placeholder="تخفیف (درصد)"
          value={currentColor.discount}
          onChange={(e) =>
            setCurrentColor((prev) => ({ ...prev, discount: e.target.value }))
          }
        />
        <button className={style.formButton} type="button" onClick={addColor}>
          اضافه کردن رنگ
        </button>

        <div className={style.colors}>
          {product.colors.map((color, index) => (
            <div
              key={index}
              className={style.color}
              onClick={() => removeColor(index)}
            >
              <div
                style={{ background: color.color }}
                className={style.colorBox}
              ></div>
              <p>قیمت: {color.price}</p>
              <p>موجودی: {color.inventory}</p>
              <p>تخفیف: {color.discount}%</p>
            </div>
          ))}
        </div>
        <div className={style.extraExplain}>
          <p>
            - در این فرم میتوانید قیمت و موجودی را برای کالای خود تایین کنید .
            (درصورتی که محصول رنگ بندی ندارد و در صورتی که محصول رنگ های متنوع
            دارد میتوانید برای هر رنگ قیمت جدا مشخص کنید)
          </p>
          <p>
            - رنگ بندی انتخابی شما در کادر بالا نمایش داده میشود و در صورت لزوم
            میتوانید با کلیک روی آن ٫ آنرا از لیست حذف کنید .
          </p>
          <p>
            - حداقل یک مورد با رنگ بندی یا بدون رنگ بندی باید به لیست اضافه کنید
            .
          </p>
        </div>
      </div>

      {/* ==================== فرم جزئیات ==================== */}
      <div className={style.form3}>
        <h3 className={style.formTitle}>جزئیات تکمیلی</h3>
        <input
          placeholder="ویژگی"
          value={newDetail.option}
          onChange={(e) =>
            setNewDetail((prev) => ({ ...prev, option: e.target.value }))
          }
        />
        <input
          placeholder="توضیح"
          value={newDetail.explain}
          onChange={(e) =>
            setNewDetail((prev) => ({ ...prev, explain: e.target.value }))
          }
        />
        <button className={style.formButton} type="button" onClick={addDetail}>
          اضافه کردن ویژگی
        </button>

        <div className={style.options}>
          {product.details.map((detail, index) => (
            <div
              key={index}
              className={style.option}
              onClick={() => removeDetail(index)}
            >
              <strong>{detail.option}:</strong> {detail.explain}
            </div>
          ))}
        </div>
        <div className={style.extraExplain}>
          <p>
            - در این بخش میتوانید ویژگی های محصول را به آن اضافه کنید (حداقل یک
            مورد الزامیست)
          </p>
        </div>
      </div>

      <button
        className={style.postProduct}
        onClick={handleSubmit}
        disabled={!isFormValid()}
      >
        ثبت محصول نهایی
      </button>
    </div>
  );
}
