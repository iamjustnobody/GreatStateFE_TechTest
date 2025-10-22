export type Book = {
  id: string;
  title: string;
  author: string;
  genre: string;
  price: number;
  rating: number;
  reviews?: number;
  tags: string[];
  description: string;
  cover: string;
  inStock: boolean;
};
