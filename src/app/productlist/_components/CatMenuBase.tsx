"use client";

import clsx from "clsx";

import MenuItem from "./MenuItem";
import { Category, Event, SubCategory, SubEvent } from "@/types";

// 渲染分類選單: 先活動表，再分類表

export default function catMenuBase({
  categories,
  subCategories,
  events,
  subEvents,
  mainCatPath,
  subCatPath,
  eventPath,
  subEventPath,
}: {
  categories: Category[];
  subCategories: SubCategory[];
  events: Event[];
  subEvents: SubEvent[];
  mainCatPath: string;
  subCatPath: string;
  eventPath: string;
  subEventPath: string;
}) {
  // - ✅將主副分類合併成一個巢狀物件

  // -- 分類 + 子分類
  const categoryFull = categories.map((cat) => ({
    ...cat,
    subItems: subCategories.filter((sub) => sub.parent_id === cat.id),
  }));

  // -- 活動 + 子活動
  const eventsFull = events.map((e) => ({
    ...e,
    subItems: subEvents.filter((sub) => sub.parent_id === e.id),
  }));

  return (
    <ul className={clsx("d-flex flex-column gap-8", "w-100", "list-unstyled")}>
      {
        //活動列表
        eventsFull.map((e) => {
          return e.subItems.length !== 0 ? (
            <MenuItem
              key={e.id}
              title={e.title}
              path={e.path}
              icon={e.icon}
              items={e.subItems}
              mainPath={eventPath}
              subPath={subEventPath}
              isEvent
            />
          ) : (
            <MenuItem
              key={e.id}
              title={e.title}
              path={e.path}
              icon={e.icon}
              items={e.subItems}
              mainPath={eventPath}
              subPath={subEventPath}
              isEvent
            />
          );
        })
      }
      {
        //分類列表
        categoryFull.map((cat) => {
          return cat.subItems.length !== 0 ? (
            <MenuItem
              key={cat.id}
              title={cat.title}
              path={cat.path}
              icon={cat.icon}
              items={cat.subItems}
              mainPath={mainCatPath}
              subPath={subCatPath}
            />
          ) : (
            <MenuItem
              key={cat.id}
              title={cat.title}
              path={cat.path}
              icon={cat.icon}
              items={cat.subItems}
              mainPath={mainCatPath}
              subPath={subCatPath}
            />
          );
        })
      }
    </ul>
  );
}
