export type ProductCategory = 'all' | 'bags' | 'shoes' | 'new-arrivals';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'bags' | 'shoes';
  isNewArrival?: boolean;
  price: number;
  compareAtPrice?: number;
  subtitle: string;
  description: string;
  features: string[];
  materials: string;
  dimensions?: string;
  image: string;
  image_url?: string;
  secondaryImage?: string;
  colors: ProductColor[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  stockStatus: 'In Stock' | 'Low Stock' | 'Limited Batch';
}

export interface CartItem {
  product: Product;
  selectedColor: ProductColor;
  selectedSize: string;
  quantity: number;
}
