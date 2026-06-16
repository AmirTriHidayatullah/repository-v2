import React, { useState, useRef } from "react";

export const ScreenReaderOnly = ({ children }) => {
  return (
    <span
      style={{
        position: "absolute",
        width: "1px",
        height: "1px",
        padding: "0",
        margin: "-1px",
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        borderWidth: "0",
      }}
    >
      {children}
    </span>
  );
};

export const useFocusManagement = () => {
  const initialFocus = useRef(null);
  const setInitialFocus = (ref) => {
    if (ref) initialFocus.current = ref;
  };
  const returnFocus = () => {
    if (initialFocus.current) initialFocus.current.focus();
  };
  return { setInitialFocus, returnFocus };
};

export const useKeyboardNavigation = (items, onSelect) => {
  const [selected, setSelected] = useState(0);

  const handleKeyDown = (e) => {
    let newIndex = selected;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      newIndex = (selected + 1) % items.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      newIndex = (selected - 1 + items.length) % items.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      newIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      newIndex = items.length - 1;
    }
    setSelected(newIndex);
    if (onSelect) onSelect(newIndex);
  };

  return { selected, handleKeyDown };
};