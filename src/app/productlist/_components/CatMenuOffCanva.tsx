"use client";
import { useState } from "react";
import { Button, Offcanvas } from "react-bootstrap";
import clsx from "clsx";
import CatMenuBase from "./CatMenuBase";
import { Category, Event, SubCategory, SubEvent, CategoryItem } from "@/types";

// 渲染行動版的分類選單: 按鈕 + offcanvas
export default function CatMenuOffCanva({
  allCategories,
  categories,
  subCategories,
  events,
  subEvents,
  mainCatPath,
  subCatPath,
  eventPath,
  subEventPath,
}: {
  allCategories: CategoryItem[];
  categories: Category[];
  subCategories: SubCategory[];
  events: Event[];
  subEvents: SubEvent[];
  mainCatPath: string;
  subCatPath: string;
  eventPath: string;
  subEventPath: string;
}) {
  // - 控制 offcanvas的開關
  const [listShow, setListShow] = useState(false);
  const handleShow = () => setListShow(true);
  const handleHide = () => setListShow(false);

  // - 變換按鈕文字: 與分類 / 子分類title同步

  const activePath = subEventPath || subCatPath || eventPath || mainCatPath;

  const displayTitle = activePath
    ? allCategories?.find((i) => i.path === activePath)?.title || "產品分類"
    : "選擇產品分類";

  return (
    <>
      <div className={clsx("d-block d-lg-none", "mb-40")}>
        <h2 className={clsx("fs-16 fw-bold mb-20")}>產品分類</h2>
        <Button
          className={clsx("btn-main w-100", "p-8", "rounded-3 text-start")}
          onClick={handleShow}
        >
          {displayTitle}
        </Button>
        <Offcanvas
          show={listShow}
          onHide={handleHide}
          placement="bottom"
          className="bg-sd-1 rounded-top-4 p-12"
          style={{ height: "auto", minHeight: "40vh" }}
        >
          <Offcanvas.Header className="d-flex flex-column p-0">
            <Offcanvas.Title
              className={clsx(
                "fw-bold text-center",
                "mb-20 w-100 ps-0 pe-0 pb-12",
                "border-pm-3 border-bottom border-2",
              )}
            >
              產品分類
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="p-0">
            <CatMenuBase
              categories={categories}
              subCategories={subCategories}
              events={events}
              subEvents={subEvents}
              mainCatPath={mainCatPath || ""}
              subCatPath={subCatPath || ""}
              eventPath={eventPath || ""}
              subEventPath={subEventPath || ""}
            />
          </Offcanvas.Body>
        </Offcanvas>
      </div>
    </>
  );
}
