import { Product } from './product.model';

// Cart lives only in the browser until the user confirms the order
export interface CartItem {
  product: Product;
  quantity: number;
}
