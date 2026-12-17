import { User } from './user.model';

// Same shape as the Order JSON returned by Spring Boot
export interface Order {
  id?: number;
  user: User | { id: number };           // @ManyToOne in Spring Boot
  phone: string;
  address: string;
  totalPrice: number;
  status?: string;
}
