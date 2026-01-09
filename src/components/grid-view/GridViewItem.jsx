import React from "react";
import { useViewContext } from "../../context/view-context/view-context";
import { useNavigate } from "react-router-dom";
import IconEye from "./../../assets/icons/IconEye";

const GridViewItem = ({ item }) => {
  const navigate = useNavigate();
  const { clear, select, deselect, itemIsSelected, setPreviewEye } =
    useViewContext();
  const handleOnSelectionChange = (e, _item) => {
    const val = e.currentTarget.checked;
    if (val) {
      select(_item);
    } else {
      deselect(_item);
    }
  };
  return (
    <div
      onClick={
        item.url
          ? () => {
              setPreviewEye(item);
            }
          : undefined
      }
      key={item.id}
      className="grid-view-item"
      onDoubleClick={
        !f.url
          ? () => {
              clear();
              navigate("/folder/" + item.id);
            }
          : undefined
      }
    >
      <input
        type="checkbox"
        chacked={itemIsSelected(item)}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => {
          e.stopPropagation();
          handleOnSelectionChange(e, item);
        }}
      />
      <img src={item.url || "/folder-blue.webp"} />
      <span>{item.name}</span>
    </div>
  );
};

export default GridViewItem;
