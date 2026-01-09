import React from "react";
import { useViewContext } from "../../context/view-context/view-context";
import { useNavigate } from "react-router-dom";
import IconEye from "./../../assets/icons/IconEye";

const ListViewItem = ({ item }) => {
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
      key={item.id}
      className="list-view-item"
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
        onChange={(e) => handleOnSelectionChange(e, item)}
      />
      <img src={item.url || "/folder-blue.webp"} />
      <span>{item.name}</span>
      <div className="actions">
        {Boolean(item.url) && (
          <IconEye
            onClick={() => {
              setPreviewEye(item);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default ListViewItem;
