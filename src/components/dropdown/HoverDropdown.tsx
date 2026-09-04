// - 下拉式選單的父元件

"use client";
import clsx from "clsx";
import { useId, useRef, useState } from "react";
import Link from "next/link";
import { Dropdown } from "react-bootstrap";

interface TypeHoverDropdown {
  title: React.ReactNode;
  link?: string;
  style?: string;
  titleStyle?: string;
  children?: React.ReactNode;
}

export default function HoverDropdown({
  title,
  link,
  style,
  titleStyle,
  children,
}: TypeHoverDropdown) {
  const [show, setShow] = useState(false); // - dropdown 的show prop
  const hoverRef = useRef<NodeJS.Timeout | null>(null); // - 用來延遲dropdown的開關
  const dropdownId = useId(); //- dropdown.toggle 的id

  // - 控制dropdown 開關
  const handleOpen = () => {
    // -- 如果dropdown 正在計時關閉，就馬上取消
    if (hoverRef.current) {
      clearTimeout(hoverRef.current);
    }
    setShow(true);
  };
  const handleClose = () => {
    hoverRef.current = setTimeout(() => {
      setShow(false);
    }, 500);
  };

  return (
    <>
      <Dropdown
        show={show}
        className={style}
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
      >
        <Dropdown.Toggle
          as={link ? Link : "div"}
          href={link || "#"}
          id={`dropdown-${dropdownId}`}
          bsPrefix="hoverDropToggle"
          className={titleStyle}
        >
          {title}
        </Dropdown.Toggle>
        <Dropdown.Menu
          align="end"
          className={clsx("hoverDropMenu", "mt-28", "border-pm-3 bg-pm-1")}
          style={{ minWidth: 500 }}
        >
          {children}
        </Dropdown.Menu>
      </Dropdown>
    </>
  );
}
