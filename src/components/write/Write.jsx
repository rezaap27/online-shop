import React from "react";
import style from "./write.module.css";
import { useState } from "react";
import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";
import FroalaEditor from "react-froala-wysiwyg";
import "froala-editor/js/plugins.pkgd.min.js";
import "froala-editor/js/plugins/save.min.js";
import FroalaEditorView from "react-froala-wysiwyg/FroalaEditorView";

export default function Write() {
  const [postData, setPostData] = useState({
    tittle: "",
    text: "",
    img: "https://images.theconversation.com/files/407039/original/file-20210617-15-2h4ak3.jpg?ixlib=rb-1.1.0&rect=0%2C10%2C3500%2C2321&q=45&auto=format&w=926&fit=clip",
    cat: { categories: [] },
    author: "",
    publicationDate: new Date().toISOString().split("T")[0],
    model: null,
  });
  const [cats, setCats] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const Item = cats.map((item, index) => {
    return (
      <p
        onClick={() => {
          setCats((currentCat) => currentCat.filter((item, i) => i !== index));
        }}
        className={style.singleCat}
      >
        #{item}
      </p>
    );
  });
  return (
    <div className={style.writeWrapper}>
      <div className={style.addImage}>
        <img src={postData.img} alt="" />
        <div className="">
          <i
            onClick={() => {
              setPostData({ ...postData, img: "" });
            }}
            className="far fa-trash-alt"
            id={style.deletePhotoIcon}
          ></i>
          <label htmlFor="fileInput">
            <i id={style.addPhotoIcon} className="fas fa-plus"></i>
          </label>
          <input
            id="fileInput"
            onChange={(e) => {
              setPostData({
                ...postData,
                img: URL.createObjectURL(e.target.files[0]),
              });
            }}
            type="file"
            style={{ display: "none" }}
          />
        </div>
      </div>
      <div className={style.catDisplay}>{Item}</div>
      <div className={style.addCategory}>
        <input
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
          type="text"
          placeholder="categories...."
        ></input>
        <i
          onClick={() => {
            if (cats.length < 3 && inputValue !== "") {
              setCats((el) => [...el, inputValue]);
            }
            setInputValue("");
          }}
          className={`${style.addCatIcon} fa-solid fa-plus`}
        ></i>
      </div>
      <textarea
        className={style.writeTitle}
        placeholder="Title"
        type="text"
        autoFocus={true}
        value={postData.tittle}
        onChange={(e) => {
          setPostData({ ...postData, tittle: e.target.value });
        }}
      />
      <FroalaEditor
        model={postData.model}
        onModelChange={(e) => setPostData({ ...postData, model: e })}
        config={{
          placeholderText: " type here ...",
          charCounterCount: true,
        }}
        tag="textarea"
      />
      <button className={style.submit}>submit</button>
    </div>
  );
}
/*      <p>
        <FroalaEditorView model={postData.model} />
      </p>*/
