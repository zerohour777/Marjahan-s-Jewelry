export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  imageUrls: string[];
  description: string;
}

export interface User {
  name: string;
  email: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
