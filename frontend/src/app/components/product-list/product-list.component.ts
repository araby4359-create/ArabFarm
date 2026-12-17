import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';
import { Page } from '../../models/page.model';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];      // the products of the current page only
  categories: Category[] = [];
  loading = true;
  errorMessage = '';
  toast = '';

  selectedCategory = 'all';      // category code, or 'all'
  searchText = '';
  perPage = 12;
  columns = 5;
  page = 1;                      // page shown to the user (starts from 1)
  totalPages = 1;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe(data => {
      this.categories = data;
      this.loadProducts();
    });

    // the navbar sends ?cat=tools or ?q=بذور in the URL
    this.route.queryParamMap.subscribe(params => {
      this.searchText = params.get('q') || '';
      this.selectedCategory = params.get('cat') || 'all';
      this.page = 1;
      this.loadProducts();
    });
  }

  // asks the server for one page only (pagination)
  loadProducts(): void {
    const pageNumber = this.page - 1;   // Spring starts from 0
    let request: Observable<Page<Product>>;

    if (this.searchText) {
      request = this.productService.searchProducts(this.searchText, pageNumber, this.perPage);
    } else if (this.currentCategory) {
      request = this.productService.getProductsByCategory(this.currentCategory.id, pageNumber, this.perPage);
    } else {
      request = this.productService.getProducts(pageNumber, this.perPage);
    }

    this.loading = true;
    request.subscribe({
      next: data => {
        this.products = data.content;
        this.totalPages = data.totalPages;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'تعذّر تحميل المنتجات. تأكد إن Spring Boot شغال على localhost:8080';
        this.loading = false;
      }
    });
  }

  get currentCategory(): Category | undefined {
    return this.categories.find(c => c.code === this.selectedCategory);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get title(): string {
    if (this.searchText) return `نتائج البحث عن "${this.searchText}"`;
    return this.currentCategory?.name || 'كل المنتجات';
  }

  pickCategory(code: string): void {
    this.selectedCategory = code;
    this.searchText = '';
    this.page = 1;
    this.loadProducts();
  }

  goToPage(n: number): void {
    this.page = n;
    this.loadProducts();
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  }

  changePerPage(n: number): void {
    this.perPage = n;
    this.page = 1;
    this.loadProducts();
  }

  onAdd(event: { product: Product, quantity: number }): void {
    this.cartService.add(event.product, event.quantity);
    this.toast = 'تمت الإضافة إلى السلة';
    setTimeout(() => this.toast = '', 2200);
  }
}
