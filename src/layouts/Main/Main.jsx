import React, { use } from "react";
import "./Main.styles.css";
import { preview } from "vite";

const Main = ({ sidebar, folderName, content, toolbar, preview }) => {
  return (
    <div id="container">
      <div id="side-bar">{sidebar}</div>
      <div id="content-host">
        <div id="top-nav">
          <h1 id="folder-name">{folderName}</h1>
          <div id="search-host">
            <input type="text" />
          </div>
        </div>
        <div id="toolbar">{toolbar}</div>
        <div id="content-and-preview">
          <div id="content">{content}</div>
          <div id="preview">{preview}</div>
        </div>
      </div>
    </div>
  );
};

export default Main;
