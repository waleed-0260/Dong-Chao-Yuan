import { IMG } from "./images";

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  { src: IMG.heroGoose, alt: "Brined-and-braised goose platter", caption: "卤水鹅 Brined-and-Braised Goose" },
  { src: IMG.dimSumSteamer, alt: "Bamboo steamer of dim sum", caption: "点心 Dim Sum Steamer" },
  { src: IMG.food8, alt: "Chaoshan fish rice", caption: "鱼饭 Chaoshan Fish Rice" },
  { src: IMG.chineseFood1, alt: "Braised platter", caption: "卤水拼盘 Braised Platter" },
  { src: IMG.dumplings1, alt: "Teochew dumplings", caption: "潮州水晶饺 Teochew Dumplings" },
  { src: IMG.diningRoom, alt: "Dining room", caption: "Main Dining Hall" },
  { src: IMG.fineDining, alt: "Private room table setting", caption: "Private Room" },
  { src: IMG.soup1, alt: "Teochew porridge with condiments", caption: "潮州粥 Teochew Porridge" },
  { src: IMG.seafood1, alt: "Live seafood", caption: "鲜活海鲜 Live Seafood" },
  { src: IMG.bambooSteamer, alt: "Prawn dumplings", caption: "虾饺 Prawn Dumplings" },
  { src: IMG.dumplings2, alt: "Char siew sou pastry", caption: "叉烧酥 Char Siew Sou" },
  { src: IMG.restaurant1, alt: "Gongfu tea service", caption: "功夫茶 Gongfu Tea" },
];
