import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

// The cart is kept in localStorage, it goes to the server only on checkout.
@Injectable({
  providedIn: 'root'
})
export class CartService {

  items: CartItem[] = [];

  constructor() {
    const saved = localStorage.getItem('af-cart');
    if (saved) {
      this.items = JSON.parse(saved);
    }
  }

  add(product: Product, quantity: number): void {
    const existing = this.items.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
    this.save();
  }

  remove(productId: number): void {
    this.items = this.items.filter(item => item.product.id !== productId);
    this.save();
  }

  clear(): void {
    this.items = [];
    this.save();
  }

  getCount(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.quantity * item.product.price, 0);
  }

  private save(): void {
    localStorage.setItem('af-cart', JSON.stringify(this.items));
  }
}
