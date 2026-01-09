import React, { useState } from "react";
import "./GridView.styles.css";
import { useViewContext } from "../../context/view-context/view-context";
import { file } from "../../services/backend/folder";
import { useNavigate, useParams } from "react-router-dom";
import { useFolderQuery } from "../../queries/useFolderQuery";
import GridViewItem from "./GridViewItem";

const GridView = ({ files, folders }) => {
  const navigate = useNavigate();

  const params = useParams();
  const folder = useFolderQuery(params.id);
  const { clear, itemIsSelected, setSelection } = useViewContext();

  const bulk = (e) => {
    const val = e.currentTarget.checked;
    if (val) {
      setSelection([...(folders || []), ...(files || [])]);
    } else {
      clear();
    }
  };
  return (
    <div className="grid-view">
      
      <div
        key="parentfolder"
        className="grid-view-item"
        onDoubleClick={() => {
          clear();
          navigate("/folder/" + folder.find.data.parentId || "null");
        }}
      >
        <img src="/folderblue.webp" style={{ marginLeft: "30px" }} />

        <span>...</span>
      </div>
      {[...(folders || []), ...(files || [])].map((f) => {
        return <GridViewItem item={f} />;
      })}
    </div>
  );
};

export default GridView;
