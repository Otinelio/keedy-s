import type { ImageKey } from "@/assets/images";

export type MenuCategory =
  | "Tout"
  | "Burgers"
  | "Pâtes"
  | "Cocktails"
  | "Desserts"
  | "Petit-déjeuner";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, "Tout">;
  imageKey: ImageKey;
}

export const menuItems: MenuItem[] = [
  {
    id: "smash-keedys",
    name: "Le Smash Keedy's",
    description:
      "Double steak, cheddar fondu, oignons caramélisés, sauce maison",
    price: 5500,
    category: "Burgers",
    imageKey: "burger",
  },
  {
    id: "chicken-avocado",
    name: "Chicken Avocado Burger",
    description: "Poulet croustillant, avocat frais, mayo épicée, roquette",
    price: 5000,
    category: "Burgers",
    imageKey: "burger",
  },
  {
    id: "aglio-olio",
    name: "Spaghetti Aglio Olio",
    description: "Ail confit, piment doux, huile d'olive, parmesan 24 mois",
    price: 4500,
    category: "Pâtes",
    imageKey: "pasta",
  },
  {
    id: "penne-arrabiata",
    name: "Penne Arrabiata",
    description: "Sauce tomate piquante, basilic frais, pecorino romano",
    price: 4000,
    category: "Pâtes",
    imageKey: "pasta",
  },
  {
    id: "old-fashioned",
    name: "Old Fashioned Lomé",
    description: "Bourbon, bitter angostura, sirop de canne, zeste d'orange",
    price: 4500,
    category: "Cocktails",
    imageKey: "cocktail",
  },
  {
    id: "negroni",
    name: "Negroni Phénicien",
    description: "Gin, campari, vermouth rouge, écorce d'orange",
    price: 5000,
    category: "Cocktails",
    imageKey: "cocktail2",
  },
  {
    id: "fondant",
    name: "Fondant Chocolat Noir",
    description: "Cœur coulant, glace vanille, feuille d'or",
    price: 3500,
    category: "Desserts",
    imageKey: "dessert",
  },
  {
    id: "creme-brulee",
    name: "Crème Brûlée",
    description: "Vanille de Madagascar, caramel croquant",
    price: 3000,
    category: "Desserts",
    imageKey: "dessert",
  },
  {
    id: "eggs-benedict",
    name: "Eggs Benedict",
    description: "Œufs pochés, bacon fumé, hollandaise, english muffin",
    price: 4000,
    category: "Petit-déjeuner",
    imageKey: "breakfast",
  },
  {
    id: "avocado-toast",
    name: "Avocado Toast",
    description: "Pain de campagne, avocat, œuf mollet, graines",
    price: 3500,
    category: "Petit-déjeuner",
    imageKey: "breakfast",
  },
];

export const menuCategories: MenuCategory[] = [
  "Tout",
  "Burgers",
  "Pâtes",
  "Cocktails",
  "Desserts",
  "Petit-déjeuner",
];
