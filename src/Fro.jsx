import React, { useState, useEffect } from "react";
import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";
import FroalaEditor from "react-froala-wysiwyg";
import "froala-editor/js/plugins.pkgd.min.js";
import "froala-editor/js/plugins/save.min.js";
import FroalaEditorView from "react-froala-wysiwyg/FroalaEditorView";
export default function Fro() {
  const [model, setModel] = useState(null);

  return (
    <div className="App">
      <header className="App-header"></header>
      <FroalaEditor
        model={model}
        onModelChange={(e) => setModel(e)}
        config={{
          placeholderText: " type here ...",
          charCounterCount: true,
        }}
        tag="textarea"
      />
      <p>
        <FroalaEditorView model={model} />
      </p>
    </div>
  );
}
