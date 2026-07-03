import type { SetMenu } from "@/types";
import { IMG } from "./images";

export const SET_MENUS: SetMenu[] = [
  {
    id: "set-lunch-98",
    name: "Teochew Set Lunch",
    chineseName: "潮州套餐午市",
    price: "RM98++",
    pax: 4,
    description:
      "A steal — six dishes that showcase the breadth of Teochew cooking in one sitting, impressive with its variety and execution. Perfect for a business lunch or family gathering.",
    courses: [
      { name: "Teochew Dumplings", chineseName: "潮州水晶饺" },
      { name: "Char Siew Sou", chineseName: "叉烧酥" },
      { name: "Chives Pancakes", chineseName: "韭菜煎饼" },
      { name: "Braised Platter", chineseName: "卤水拼盘" },
      { name: "Stir-Fried Kuey Teow", chineseName: "干炒粿条" },
      { name: "Jelly Dessert", chineseName: "潮州凉粉" },
    ],
    image: IMG.chineseFood1,
  },
  {
    id: "set-dinner-388",
    name: "Reunion Dinner Set",
    chineseName: "团圆晚宴套餐",
    price: "RM388++",
    pax: 6,
    description:
      "A fuller banquet spread for family reunions and celebrations, anchored by our signature braised goose and a whole steamed live fish.",
    courses: [
      { name: "Braised Platter", chineseName: "卤水拼盘" },
      { name: "Steamed Live Fish", chineseName: "清蒸活鱼" },
      { name: "Salted Egg Yolk Prawns", chineseName: "咸蛋黄虾" },
      { name: "Four Heavenly Kings Vegetables", chineseName: "四大天王" },
      { name: "Seafood Hor Fun", chineseName: "海鲜河粉" },
      { name: "Teochew Plain Porridge", chineseName: "潮州白粥" },
      { name: "Yam Paste with Ginkgo", chineseName: "芋泥白果" },
    ],
    image: IMG.heroGoose,
  },
  {
    id: "set-banquet-688",
    name: "Grand Banquet Set",
    chineseName: "豪华宴会套餐",
    price: "RM688++",
    pax: 10,
    description:
      "Our most complete banquet menu for large celebrations — live crab, whole fish, and a full spread of Teochew classics for the banquet hall or private room.",
    courses: [
      { name: 'Chaoshan "Fish Rice"', chineseName: "鱼饭" },
      { name: "Live Crab", chineseName: "鲜活蟹" },
      { name: "Brined-and-Braised Goose", chineseName: "卤水鹅" },
      { name: "Wok-Fried Clams with Basil", chineseName: "金不换炒蛤蜊" },
      { name: "Stir-Fried Beef with Ginger & Spring Onion", chineseName: "姜葱炒牛肉" },
      { name: "Claypot Rice with Preserved Meats", chineseName: "腊味煲仔饭" },
      { name: "Longevity Mee Sua", chineseName: "长寿面线" },
      { name: "Sesame Glutinous Balls", chineseName: "芝麻球" },
    ],
    image: IMG.diningRoom,
  },
];
