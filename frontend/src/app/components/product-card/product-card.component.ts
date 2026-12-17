import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {

  @Input() product!: Product;
  @Input() list = false;
  @Output() add = new EventEmitter<{ product: Product, quantity: number }>();

  quantity = 1;
  noPhoto = false;   // becomes true if the product has no photo

  addToCart(): void {
    this.add.emit({ product: this.product, quantity: this.quantity });
    this.quantity = 1;
  }
}
