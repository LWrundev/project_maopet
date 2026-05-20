"use client";

import clsx from "clsx";

import MenuItem from "./MenuItem";

// 渲染分類選單

export default function catMenuBase({
  catData,
  mainCatPath,
  subCatPath,
  eventPath,
  tagPath,
}: {
  catData: NavData;
  mainCatPath: string;
  subCatPath: string;
  eventPath: string;
  tagPath: string;
}) {
  //將主副分類合併成一個巢狀物件
  const categories = catData?.categories.map((cat) => ({
    ...cat,
    subCategories: catData?.subCategories.filter(
      (sub) => sub?.parentId === cat.id,
    ),
  }));

  return (
    <ul className={clsx("d-flex flex-column gap-8", "w-100", "list-unstyled")}>
      {
        //活動列表
        catData.event.map((e) => {
          return e.items.length !== 0 ? (
            <MenuItem
              key={e.id}
              title={e.title}
              path={e.path}
              icon={e.icon}
              items={e.items}
              mainCatPath={eventPath}
              subCatPath={tagPath}
              isEvent
            />
          ) : (
            <MenuItem
              key={e.id}
              title={e.title}
              path={e.path}
              icon={e.icon}
              items={e.items}
              mainCatPath={mainCatPath}
              subCatPath={subCatPath}
              isEvent
            />
          );
        })
      }
      {
        //分類列表
        categories.map((cat) => {
          return cat.subCategories.length !== 0 ? (
            <MenuItem
              key={cat.id}
              title={cat.title}
              path={cat.path}
              icon={cat.icon}
              items={cat.subCategories}
              mainCatPath={mainCatPath}
              subCatPath={subCatPath}
            />
          ) : (
            <MenuItem
              key={cat.id}
              title={cat.title}
              path={cat.path}
              icon={cat.icon}
              items={cat.subCategories}
              mainCatPath={mainCatPath}
              subCatPath={subCatPath}
            />
          );
        })
      }
    </ul>
  );
}
