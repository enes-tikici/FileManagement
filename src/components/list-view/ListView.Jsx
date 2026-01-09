import React, { useState } from "react";
import "./ListView.styles.css";
import { useViewContext } from "../../context/view-context/view-context";
import { file } from "../../services/backend/folder";
import { useNavigate, useParams } from "react-router-dom";
import { useFolderQuery } from "../../queries/useFolderQuery";
import ListViewItem from "./ListViewItem";

const ListView = ({ files, folders }) => {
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
    <div className="list-view">
      <div className="list-view-title list-view-item">
        <input type="checkbox" onChange={bulk} />
        <span>Name</span>
      </div>
      <div
        key="parentfolder"
        className="list-view-item"
        onDoubleClick={() => {
          clear();
          navigate("/folder/" + folder.find.data.parentId || "null");
        }}
      >
        <img src="/folderblue.webp" style={{ marginLeft: "30px" }} />

        <span>...</span>
      </div>
      {[...(folders || []), ...(files || [])].map((f) => {
        return <ListViewItem item={f} />;
      })}
    </div>
  );
};

export default ListView;
