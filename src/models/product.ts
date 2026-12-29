export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  categoryName: string;
}

export type CreateProduct = Omit<Product, 'id' | 'categoryName'>;
export type UpdateProduct = Omit<Product, 'categoryName'>;
