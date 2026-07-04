"use client";
import { Accordion } from "react-bootstrap";
import clsx from "clsx";
import Link from "next/link";
import CustomAccToggle from "./CustomAccToggle";
import { iconMap } from "@/utils/listIconMap";
import { CategoryItem } from "@/types";

// 🪂 負責 catMenuBase - 分類按鈕列表的渲染 <li>
//
export default function MenuItem({
  title,
  path,
  icon,
  items,
  mainPath,
  subPath,
  isEvent = false,
}: {
  title: string | null;
  path: string | null;
  icon: string | null;
  items: CategoryItem[];
  mainPath: string;
  subPath: string;
  isEvent?: boolean;
}) {
  const Icon = icon && iconMap[icon]; //比對Data.icon與iconMap，將元件化的Icon代進來
  const hasSub = items && items.length > 0; // - 判斷主活動分類下是否有副分類(items)

  // - 判斷參數類型是"活動"還是"分類"，傳給Link-herf，作為key
  //    (針對 Event 或 Category 調整參數名，全小寫)
  const mainKey = isEvent ? "event" : "maincategory";
  const subKey = isEvent ? "subevent" : "subcategory";

  // - 主分類按鈕：判斷按鈕是否 同 當前主分類，且沒有子分類，則套用'active'樣式
  const isMainActive = mainPath === path && !subPath;

  // - 抽出重複的架構:按鈕文字
  const content = (
    <div className="d-flex align-items-center">
      {Icon && <Icon className="text-pm-4 fs-24 fs-lg-36 me-lg-8 me-4" />}

      <span className="fs-md-20">{title}</span>
    </div>
  );
  // - 如果該分類下面沒有子分類，元件就以純LINK渲染
  if (!hasSub) {
    return (
      <li>
        <Link
          href={`/productlist?${mainKey}=${path}`}
          className={clsx(
            "d-block p-8",
            "product-cat",
            isMainActive && "active",
          )}
          scroll={false}
        >
          <div className="d-flex align-items-center">
            {Icon && <Icon className="text-pm-4 fs-24 fs-lg-36 me-lg-8 me-4" />}
            <span className="fs-md-20">{title}</span>
          </div>
        </Link>
      </li>
    );
  }
  // - 如果該分類下有子分類，那就要渲染Accordion手風琴
  return (
    <>
      <li>
        <Accordion
          flush
          defaultActiveKey={mainPath === path ? path : ""}
          key={mainPath}
        >
          <Accordion.Item eventKey={path || "error"} className="bg-transparent">
            <CustomAccToggle eventKey={path} isActive={isMainActive}>
              {content}
            </CustomAccToggle>
            <Accordion.Collapse eventKey={path || "error"}>
              <ul className={clsx("list-unstyled", "d-flex flex-column gap-4")}>
                {items.map((sub) => {
                  const isSubActive = mainPath === path && subPath === sub.path;
                  return (
                    <li key={sub.id}>
                      <Link
                        href={`/productlist?${mainKey}=${path}&${subKey}=${sub.path}`}
                        scroll={false}
                        className={clsx(
                          "d-block w-100",
                          "py-8 ps-36",
                          "product-cat",
                          isSubActive && "active",
                        )}
                      >
                        <span>{sub.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Accordion.Collapse>
          </Accordion.Item>
        </Accordion>
      </li>
    </>
  );
}
