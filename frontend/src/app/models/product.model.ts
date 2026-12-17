import { Category } from './category.model';

// Same shape as the Product JSON returned by Spring Boot
export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category | { id: number };   // @ManyToOne in Spring Boot
}
