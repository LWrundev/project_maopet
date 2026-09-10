import clsx from "clsx";

//請求方法
import { productRequest } from "@/lib/requests/productRequest";
import { categoryRequest } from "@/lib/requests/categoryRequest";
import { subCategoryRequest } from "@/lib/requests/subCategoryRequest";
import { eventRequest } from "@/lib/requests/eventRequest";
import { subEventRequest } from "@/lib/requests/subEventRequest";

//--自定義元件--
import CatMenuBase from "./_components/CatMenuBase";
import CatMenuOffCanva from "./_components/CatMenuOffCanva";
import Breadcrumb from "./_components/Breadcrumb";
import ProductListLayout from "./_components/ProductListLayout";
import ProductPagination from "./_components/Pagination";
import {
  Category,
  CategoryItem,
  Event,
  ProductFull,
  SubCategory,
  SubEvent,
} from "@/types";

//-網址參數的型別
interface TypeSearchParams {
  maincategory?: string;
  subcategory?: string;
  event?: string;
  subevent?: string;
  tag?: string;
  keyword?: string;
  page?: string;
}

// - 將page整個定義為一個伺服器元件 (Server Components) ，
// 負責存取商品資料，再透過props傳給子元件，
// 以及進行html 主架構的渲染
// - [ URL-driven state management ]
// - searchParams: 提供給page.tsx的props，回傳網址參數，回傳的是全string的物件或陣列

// -⭐- title設定
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<TypeSearchParams>;
}) {
  const { maincategory, subcategory, event, subevent } = await searchParams;
  // - 🎯GET - 分類表
  const [categories, subCategories, events, subEvents] = await Promise.all([
    categoryRequest.getAll(),
    subCategoryRequest.getAll(),
    eventRequest.getAll(),
    subEventRequest.getAll(),
  ]);
  const allCategories: CategoryItem[] = [
    ...categories,
    ...subCategories,
    ...events,
    ...subEvents,
  ];
  // -- 找出對應path的分類物件
  const activeMainCat = allCategories.find((cat) => cat.path === maincategory);
  const activeSubCat = allCategories.find((sub) => sub.path === subcategory);
  const activeEvent = allCategories.find((e) => e.path === event);
  const activeSubEvent = allCategories.find((t) => t.path === subevent);

  const title =
    [activeSubCat?.title, activeMainCat?.title].filter(Boolean).join("－") ||
    [activeSubEvent?.title, activeEvent?.title].filter(Boolean).join("－") ||
    "所有商品";

  return { title: `${title}－商品列表` };
}
// -⭐- title設定 end

export default async function ProductList({
  searchParams,
}: {
  searchParams: Promise<TypeSearchParams>;
}) {
  // - 🎯取得網址參數 (全小寫)，
  // main/sub cat的內容實際上是path，這裡改動一下變數名
  const {
    maincategory: mainCatPath,
    subcategory: subCatPath,
    event: eventPath,
    subevent: subEventPath,
    keyword,
    page = "1",
  } = await searchParams;
  const limit = 6; //每頁最多顯示幾筆資料
  const currentPage = Math.max(1, Number(page)); //當前是在瀏覽第幾頁，至少是1

  // - 🎯GET - 分類表
  let categories: Category[] = [];
  let subCategories: SubCategory[] = [];
  let events: Event[] = [];
  let subEvents: SubEvent[] = [];

  try {
    [categories, subCategories, events, subEvents] = await Promise.all([
      categoryRequest.getAll(),
      subCategoryRequest.getAll(),
      eventRequest.getAll(),
      subEventRequest.getAll(),
    ]);
  } catch (error) {
    console.error("分類表載入失敗:", error);
  }

  // const navData: NavData = await categoryRequest.getAll();

  // - 網址參數用的是分類表的key -> path，要轉換成id 才能搜尋商品資料
  // --   攤平資料，建立一個方便搜尋的「查照表」
  const allCategories: CategoryItem[] = [
    ...categories,
    ...subCategories,
    ...events,
    ...subEvents,
  ];

  // -- 找出對應path的分類物件
  const activeMainCat = allCategories.find((cat) => cat.path === mainCatPath);
  const activeSubCat = allCategories.find((sub) => sub.path === subCatPath);
  const activeEvent = allCategories.find((e) => e.path === eventPath);
  const activeSubEvent = allCategories.find((t) => t.path === subEventPath);
  // --------------------------------------------------------------------
  // - 🎯GET - 商品資料
  //    依照優先度，代入請求的條件。
  //    多層比對，確認網址與資料庫都有一樣的path值。
  //       -傳統寫法(如果category有值，就傳給mainCategory)：
  //         if (category) {params.mainCategory = category;}
  //       -精簡寫法：使用邏輯子+展開子，
  //         在 進行 && 判斷後，ture 回傳物件，false 回傳false / undefined
  //               展開子遇到物件會自動把資料提出，但遇到false就會自動忽略此項
  //----------------------------------------------------------------------

  let getProducts: { data: ProductFull[]; total: number } = {
    data: [],
    total: 0,
  };
  try {
    if (keyword) {
      getProducts = await productRequest.getList({ keyword: keyword });
    } else if (eventPath === "grate") {
      getProducts = await productRequest.getGrate(5);
    } else if (eventPath === "new") {
      getProducts = await productRequest.getNew(5);
    } else {
      // -- 優先順序：一般次分類、活動次分類 > 主分類、主活動
      getProducts = await productRequest.getList({
        ...(subCatPath &&
          activeSubCat && { sub_category_id: activeSubCat.id.toString() }),
        ...(!subCatPath &&
          activeMainCat && { category_id: activeMainCat.id.toString() }),
        ...(subEventPath &&
          activeSubEvent && { sub_event_id: activeSubEvent.id.toString() }),
        ...(!subEventPath &&
          activeEvent && { event_id: activeEvent.id.toString() }),
        page: currentPage,
        pageSize: limit,
      });
    }
  } catch (error) {
    console.error("商品列表載入失敗:", error);
  }

  const { data: productData, total: totalData } = getProducts;

  // const productRes = await productRequest.getAll<ProductPage>({
  //   //  ---  多層比對，確認有抓到網址參數，參數也存在於資料庫
  //   ...(subCatPath && activeSubCat && { subCategory: activeSubCat?.id }),
  //   ...(!subCatPath && activeMainCat && { mainCategory: activeMainCat?.id }),
  //   ...(eventPath && activeEvent && { event: activeEvent?.id }),
  //   ...(!eventPath && activeSubEvent && { subEvent: activeSubEvent!.id }),
  //   _page: currentPage,
  //   _limit: limit,
  // });

  // const productData = productRes.data || [];
  // // - 🎯從 productRes.meta 抓出總資料數，並換算成總頁數
  // const totalData = productRes.meta?.total || 0;
  const totalPage = Math.ceil(totalData / limit); // -- 總筆數 ÷ 每頁資料數，無條件進位

  return (
    <>
      <section className={clsx("container", "py-lg-32 py-12")}>
        <div
          className={clsx(
            "bg-pl-hero d-flex justify-content-center align-items-center gap-8",
          )}
        >
          <span className={clsx("fw-bold fs-md-20 text-pm-4")}>\</span>
          <h1 className={clsx("z-3 m-0", "h5 fs-md-32 fw-bold text-center")}>
            產品分類
          </h1>
          <span className={clsx("fw-bold fs-md-20 text-pm-4")}>/</span>
        </div>
      </section>
      <section className={clsx("container", "py-lg-32 py-12")}>
        <Breadcrumb
          categorise={allCategories}
          mainCatPath={mainCatPath || ""}
          subCatPath={subCatPath || ""}
          eventPath={eventPath || ""}
          subEventPath={subEventPath || ""}
        />
      </section>
      <main className="container">
        {/* {行動版商品分類選單} */}
        <CatMenuOffCanva
          allCategories={allCategories}
          categories={categories}
          subCategories={subCategories}
          events={events}
          subEvents={subEvents}
          mainCatPath={mainCatPath || ""}
          subCatPath={subCatPath || ""}
          eventPath={eventPath || ""}
          subEventPath={subEventPath || ""}
        />
        <section>
          <div className="row">
            {/* {商品導航} */}
            <div className="col-lg-3 d-none d-lg-block">
              <h3
                className={clsx(
                  "mb-8 pb-12",
                  "fw-bold border-bottom border-pm-3 border-2",
                )}
              >
                產品分類
              </h3>

              <div className="">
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
              </div>
            </div>
            {/* {商品列表} */}
            <div className="col-lg-9 col-12">
              <section aria-label="商品列表">
                <ProductListLayout
                  productData={productData}
                  currentPage={currentPage}
                  total={totalData}
                />
              </section>
              {/* {分頁碼} */}
              <section className="mt-lg-60 mt-md-40 mt-20">
                <ProductPagination
                  currentPage={currentPage}
                  totalPage={totalPage}
                />
              </section>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
