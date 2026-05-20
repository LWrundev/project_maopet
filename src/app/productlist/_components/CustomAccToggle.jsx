"use client";
import { useAccordionButton } from "react-bootstrap";
import clsx from "clsx";

// 分類選單 - 展開副分類的手風琴
export default function CustomAccToggle({ children, eventKey, isActive }) {
  const handleAcco = useAccordionButton(eventKey, () => {});

  return (
    <button
      type="button"
      onClick={handleAcco}
      className={clsx(
        "btn w-100 p-8 text-start",
        "product-cat",
        isActive && "active",
      )}
    >
      {children}
    </button>
  );
}
