import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';
import { Order } from '../../models/order.model';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { OrderService } from '../../services/order.service';

// Admin dashboard: add / edit / delete products and follow the orders.
@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {

  products: Product[] = [];
  categories: Category[] = [];
  orders: Order[] = [];
  statuses = ['NEW', 'SHIPPED', 'DELIVERED'];
  tab = 'products';
  message = '';

  // the product inside the form (new or being edited)
  form: Product = this.emptyProduct();
  editingId: number | null = null;
  selectedCategoryId = 0;   // the category chosen in the form

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.categoryService.getCategories().subscribe(data => this.categories = data);
    this.orderService.getOrders().subscribe(data => this.orders = data);
  }

  loadProducts(): void {
    // the admin table shows up to 1000 products in one page
    this.productService.getProducts(0, 1000).subscribe(data => this.products = data.content);
  }

  emptyProduct(): Product {
    return {
      id: 0, name: '', price: 0, category: { id: 0 }
    };
  }

  edit(product: Product): void {
    this.form = { ...product };
    this.editingId = product.id;
    this.selectedCategoryId = product.category.id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancel(): void {
    this.form = this.emptyProduct();
    this.editingId = null;
    this.selectedCategoryId = 0;
  }

  save(): void {
    // @ManyToOne: we send the category as {"id": 3}
    this.form.category = { id: this.selectedCategoryId };

    if (this.editingId) {
      // PATCH /product/update-product-by-id/{id}
      this.productService.updateProduct(this.editingId, this.form).subscribe(() => {
        this.message = 'تم تعديل المنتج';
        this.cancel();
        this.loadProducts();
      });
    } else {
      // POST /product/create
      this.productService.createProduct(this.form).subscribe(() => {
        this.message = 'تمت إضافة المنتج';
        this.cancel();
        this.loadProducts();
      });
    }
  }

  delete(product: Product): void {
    if (!confirm('متأكد إنك عايز تمسح ' + product.name + '؟')) {
      return;
    }
    // DELETE /product/delete-product-by-id/{id}  -> 204 No Content
    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.message = 'تم حذف المنتج';
        this.loadProducts();
      },
      error: () => this.message = 'مينفعش تمسح منتج موجود في طلبات قديمة'
    });
  }

  changeStatus(order: Order, status: string): void {
    // PATCH /order/update-order-by-id/{id}
    this.orderService.updateStatus(order.id!, status).subscribe(updated => order.status = updated.status);
  }
}
