import React, { useCallback } from "react";
import useBoolean from "../../hooks/useBoolean";
import IconChevronRight from "../../assets/icons/IconChevronRight";
import IconChevronDown from "../../assets/icons/IconChevronDown";
import IconFolder from "../../assets/icons/IconFolder";
import IconFolderOpen from "../../assets/icons/IconFolderOpen";
import App from "../../App";
import { useNavigate, useParams } from "react-router-dom";

const TreeMenuItem = ({ name, id, parentId, defaultExpended }) => {
  const expended = useBoolean(defaultExpended || false);
  const navigate = useNavigate();
  const params = useParams();
  const { clear } = useViewContext();
  clear();
  const handleClick = useCallback(() => {
    console.log(id);
    navigate(`/folder/${id}`);
  }, []);

  const isCurrent = params.id === id;
  const Icon = isCurrent ? IconFolderOpen : IconFolder;
  const fontWeight = isCurrent ? "bold" : "normal";

  return (
    <div className="tree-menu-item">
      {!expended.value && (
        <div className="tree-menu-item-row">
          <button onClick={expended.setTrue}>
            <IconChevronRight />
          </button>
          <span
            className="row-title"
            style={{
              fontWeight,
            }}
            onClick={handleClick}
          >
            <Icon className="folder-icon" />
            {name}
          </span>
        </div>
      )}
      {!!expended.value && (
        <>
          <div className="tree-menu-item-row">
            <button onClick={expended.setFalse}>
              <IconChevronDown />
            </button>
            <span
              className="row-title"
              style={{
                fontWeight,
              }}
              onClick={handleClick}
            >
              <Icon className="folder-icon" />
              {name}
            </span>

            <div>
              <div className="tree-menu-sub">
                <TreeMenu parentId={id} />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TreeMenuItem;
