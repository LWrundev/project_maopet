interface CatItem {
  id: string;
  title: string;
  path: string;
  icon?: string;
  parentId?: string;
  items?: CatItem[];
}
interface CatData extends CatItem {
  icon: string;
  items: CatItem[];
}
interface SubCatData extends CatItem {
  parentId: string;
}

interface NavData {
  event: CatData[];
  categories: CatData[];
  subCategories: SubCatData[];
}

interface SpecOps {
  name: string;
  valus: string[];
}
interface SpecList {
  applicable: string;
  packagingSize: string;
  origin: string;
  validityPeriod: string;
}
interface Sku {
  id: string;
  petProductId: string;
  weight: string;
  price: number;
  stock: number;
  soldCount: number;
  dimensions?: object;
}
interface tag {
  id: string;
  label: string;
}
type descripte = string[];

interface Product {
  id: string;
  title: string;
  mainCategory: string;
  subCategory: string;
  specOptions: SpecOps;
  spec: SpecList;
  skus: Sku[];
  tags: tag;
  activity: tag[];
  description: descripte;
  notices: descripte;
  mainImage: string;
  subImages: descripte;
}

//當GET Product時含有page參數
interface ProductPage {
  data: Product[];
  meta?: {
    total?: number;
  };
}

interface Props {
  product: Product;
  mainCat?: CatData;
  subCat?: SubCatData;
}

interface cart {
  id: string;
  skuId: string;
  quantity: number;
  createAt: string;
  petProductsId: string;
  petProducts?: Product;
}

interface CartRedux {
  id: string;
  title: string;
  price: number;
  weight?: string;
  image: string;
  quantity: number;
  petProductsId?: string;
}

interface Article {
  id: string;
  image: string;
  title: string;
  summary: string;
  update: string;
}

interface ExpertTalk {
  id: string;
  image: string;
  title: string;
  job: string;
  name: string;
  content: string;
}
