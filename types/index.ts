export type MenuCategory =
  | "Dim Sum"
  | "Brined & Braised"
  | "Live Seafood"
  | "Porridge & Congee"
  | "Wok Dishes"
  | "Rice & Noodles"
  | "Desserts"
  | "Tea";

export interface MenuItem {
  id: string;
  name: string;
  chineseName: string;
  description: string;
  price: number | null;
  category: MenuCategory;
  image: string;
  chefSpecialty?: boolean;
  marketPrice?: boolean;
}

export interface SetMenuCourse {
  name: string;
  chineseName: string;
}

export interface SetMenu {
  id: string;
  name: string;
  chineseName: string;
  price: string;
  pax: number;
  description: string;
  courses: SetMenuCourse[];
  image: string;
}

export interface CartItem {
  id: string;
  name: string;
  chineseName?: string;
  price: number | null;
  quantity: number;
  image: string;
  category: string;
  marketPrice?: boolean;
}
