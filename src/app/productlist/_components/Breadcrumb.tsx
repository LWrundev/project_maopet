"use client";
import clsx from "clsx";
import Link from "next/link";
import { useMemo } from "react";

import { PawPrintIcon } from "@phosphor-icons/react";
import { CategoryItem } from "@/types";

// - 商品列表頁中麵包屑連結

export default function Breadcrumb({
  mainCatPath,
  categorise,
  subCatPath,
  eventPath,
  subEventPath,
}: {
  categorise: CategoryItem[];
  mainCatPath: string;
  subCatPath: string;
  eventPath: string;
  subEventPath: string;
}) {
  // - 🎯 找出第二層類別
  const mainInfo = useMemo(() => {
    const path = eventPath || mainCatPath;
    if (!path) return null;

    const target = categorise?.find((cat) => cat.path === path);
    // console.log("1️⃣1️⃣1️⃣", target);
    return {
      title: target?.title || "所有🐱商品",
      path: path,
      urlKey: eventPath ? "event" : "maincategory",
    };
  }, [categorise, mainCatPath, eventPath]);

  // - 🎯 找出第三層類別
  const subInfo = useMemo(() => {
    const path = subEventPath || subCatPath;
    if (!path) return null;

    const target = categorise?.find((sub) => sub.path === path);

    return {
      title: target?.title || "",
      path: path,
      urlKey: subEventPath ? "tag" : "subcategory",
    };
  }, [categorise, subCatPath, subEventPath]);

  return (
    <nav aria-label="breadcrumb" className="mb-lg-40 mb-28">
      <ol className="breadcrumb">
        <PawPrintIcon
          weight="fill"
          className="fs-24 fs-lg-28 text-pm-3 me-lg-8 me-4"
        />
        <li className="breadcrumb-item">
          <Link href="/" className="fs-14 fs-lg-20 py-4">
            首頁
          </Link>
        </li>
        {
          // - 判斷第二層的內容:subInfo 沒值就套用Link，否則為文字
          mainInfo && (
            <li className={clsx("breadcrumb-item", !subInfo && "active")}>
              {subInfo ? (
                <Link
                  href={`/productlist?${mainInfo.urlKey}=${mainInfo.path}`}
                  className={clsx("fs-14 fs-lg-20", "py-4")}
                >
                  {mainInfo.title}
                </Link>
              ) : (
                <span className={clsx("fs-14 fs-lg-20 fw-bold", "py-4")}>
                  {mainInfo.title}
                </span>
              )}
            </li>
          )
        }
        {
          // - 判斷第三層的內容:subInfo 有值就套用
          subInfo && (
            <li className={clsx("breadcrumb-item", "active")}>
              <span className={clsx("fs-14 fs-lg-20 fw-bold", "py-4")}>
                {subInfo.title}
              </span>
            </li>
          )
        }
      </ol>
    </nav>
  );
}
