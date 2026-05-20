type CatType = "event" | "normal";

interface SubCatModel {
  id: string;
  catId: string;
  title: string;
  path?: string;
}
interface CatModel {
  id: string;
  title: string;
  icon: string;
  type: CatType;
  path?: string;
  subCats?: SubCatModel[];
}

export const catsData: CatModel[] = [
  {
    id: "cat01",
    title: "新品報到",
    icon: "FireIcon",
    type: "event",
    path: "new",
  },
  {
    id: "cat02",
    title: "冠軍排名",
    icon: "MedalIcon",
    type: "event",
    path: "grate",
  },
  {
    id: "cat03",
    title: "限時搶購",
    icon: "ClockClockwiseIcon",
    type: "event",
    path: "limite-sale",
  },
  {
    id: "cat04",
    title: "寵物 | 飼料用品",
    icon: "PawPrintIcon",
    type: "normal",
    path: "pet-goods",
  },
];

export const subCatsData: SubCatModel[] = [
  {
    id: "cat03-1",
    catId: "cat03",
    title: "毛孩健康季 🐾 全面 85 折",
    path: "limite-event",
  },
  {
    id: "cat03-2",
    catId: "cat03",
    title: "周年慶 🎂 滿千折百",
    path: "year-event",
  },
  {
    id: "cat04-1",
    catId: "cat04",
    title: "飼料・罐頭・零食",
    path: "food",
  },
  {
    id: "cat04-2",
    catId: "cat04",
    title: "衣服・項圈・吊牌",
    path: "clothing",
  },
  {
    id: "cat04-3",
    catId: "cat04",
    title: "家具・玩具・其他用品",
    path: "supplies",
  },
];
