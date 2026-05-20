interface Activity {
  type: "discount" | "event" | "limit";
  label: string;
}
type Tag = "毛孩選物" | "Top 1" | "Top 2" | "Top 3";
interface Product {
  id: string;
  title: string;
  img: string;
  price: number;
  catsId?: string[];
  subCatsId?: string[];
  description?: string;
  spec?: string;
  notice?: string;
  isSold?: number;
  tags?: Tag;
  activity?: Activity[];
}

const productsData: Product[] = [
  {
    id: "qwer",
    title: "貓用天然無骨飼料 - 10kg",
    img: "/images/product/kabo-RKDRI_LK9c0-unsplash.jpg",
    price: 1999,
    catsId: ["cat04"],
    subCatsId: ["cat04-1"],
    tags: "毛孩選物",
    activity: [
      {
        type: "event",
        label: "VIP 會員獨享",
      },
      {
        type: "event",
        label: "周年慶，滿千送百",
      },
    ],
  },
  {
    id: "yterr",
    title: "智能餵食器",
    img: "/images/product/image-6.png",
    price: 3600,
    tags: "毛孩選物",
    catsId: ["cat04"],
    subCatsId: ["cat04-3"],
  },
  {
    id: "uyth",
    title: "舒壓洗毛精",
    img: "/images/product/apothecary-87-QS7mFJi2Vlk-unsplash.jpg",
    price: 900,
    tags: "毛孩選物",
    catsId: ["cat04"],
    subCatsId: ["cat04-3"],
  },
  {
    id: "fghs",
    title: "木質跳台組",
    img: "/images/product/cat-jump.png",
    price: 4200,
    tags: "毛孩選物",
    catsId: ["cat04"],
    subCatsId: ["cat04-3"],
  },
  {
    id: "tyhvh",
    title: "天然無骨飼料 - 貓 (C003)",
    img: "/images/product/image-6.png",
    price: 3161,
    catsId: ["cat04", "cat03"],
    subCatsId: ["cat04-1", "cat03-2"],
  },
  {
    id: "dhhn",
    title: "無穀物主食罐 - 貓 (C008)",
    img: "/images/product/image-6.png",
    price: 600,
    catsId: ["cat04", "cat02", "cat03"],
    subCatsId: ["cat04-1", "cat03-1"],
  },
  {
    id: "sgfsrt",
    title: "毛孩凍乾小零嘴 - 貓狗適用 (A002)",
    img: "/images/product/image-6.png",
    price: 800,
    catsId: ["cat04", "cat02"],
    subCatsId: ["cat04-1"],
  },
  {
    id: "kgjho",
    title: "益生菌咀嚼零食 - 狗 (N003)",
    img: "/images/product/image-6.png",
    price: 280,
    catsId: ["cat04", "cat01"],
    subCatsId: ["cat04-1"],
  },
  {
    id: "iduyfw",
    title: "全天然營養配方飼料 - 狗 (K011)",
    img: "/images/product/image-6.png",
    price: 3200,
    catsId: ["cat04"],
    subCatsId: ["cat04-1"],
  },
];
export default productsData;
