import React, {
  useState,
  createContext,
  useContext,
  useCallback,
  useRef,
} from "react";
import { v4 } from "uuid";
import Modal from "./Modal";
import "./Modal.style.css";

const Context = createContext(undefined);

export const ModalProvider = ({ children }) => {
  const [modals, setModals] = useState([]);
  const backDropRef = useRef(null);

  const appear = (modal) => {
    const id = v4();
    setModals([...modals, { ...modal, id }]);
  };

  const disappear = (modalId) => {
    setModals(modals.filter((m) => m.id !== modal));
  };

  const handleBackdropClick = useCallback((e) => {
    if (e.target !== backDropRef.current) return;

    setModals((prev) => {
      const newModals = [...modals];
      newModals.pop();
      return newModals;
    });
  }, []);

  return (
    <Context.Provider
      value={{
        appear,
        disappear,
      }}
    >
      {children}
      {Boolean(modals.lenght) && (
        <div ref={backDropRef} id="modals-portal" onClick={handleBackdropClick}>
          {modals.map((modal) => {
            return (
              <Modal
                key={modal.id}
                onClose={() => disappear(modal.id)}
                className={modal.className}
                style={modal.style}
                id={modal.id}
                title={modal.title}
                children={modal.children}
              />
            );
          })}
        </div>
      )}
    </Context.Provider>
  );
};

export const useModal = () => {
  const value = useContext(Context);
  if (!value) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return value;
};
