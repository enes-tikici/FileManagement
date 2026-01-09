import React from "react";
import { useModal } from "./modal-context";

const Modal = ({ children, id, title, onClose, className, style }) => {
  const { disapper } = useModal();
  const Children = children;
  return (
    <div className={`modal ${className || ""}`} style={style}>
      <div className="modal title">{title}</div>
      <div className="modal-children">
        <children modalId={id} />
      </div>
    </div>
  );
};

export default Modal;
