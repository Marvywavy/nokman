export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  currency: string;
  inStock: boolean;
  category: string;
  tags?: string[];
  createdAt?: Date;
  updatedAt?: Date;
  imageUrl: string;
  badge?: string;
}

// Optional (? means it might not exist)