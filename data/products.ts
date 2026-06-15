export type Product = {
  id: string;
  name: string;
  price: string;
  description: string;
  imageAlt: string;
  images: string[];
  accent: string;
};

export const products: Product[] = [
  {
    id: "berehynia",
    name: "Берегиня",
    price: "2 500 грн",
    description:
      "Авторська футболка з ручним розписом. Малюнок нанесений на задній частині футболки.",
    imageAlt: "Футболка Берегиня з авторським розписом",
    images: [
      "/products/berehynia-front.jpg",
      "/products/berehynia-back.jpg",
      "/products/berehynia-detail.jpg",
    ],
    accent: "from-lavender/70 via-rose/65 to-sage/55",
  },
];
