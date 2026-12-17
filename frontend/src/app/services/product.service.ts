import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { Page } from '../models/page.model';
import { API_URL } from './api';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly apiUrl = API_URL + '/product';

  constructor(private http: HttpClient) {}

  // GET /product/get-products?pageNumber=0&pageSize=12
  getProducts(pageNumber: number, pageSize: number): Observable<Page<Product>> {
    return this.http.get<Page<Product>>(this.apiUrl + '/get-products', { params: { pageNumber, pageSize } });
  }

  // GET /product/get-products-by-category/{categoryId}?pageNumber=0&pageSize=12
  getProductsByCategory(categoryId: number, pageNumber: number, pageSize: number): Observable<Page<Product>> {
    return this.http.get<Page<Product>>(this.apiUrl + '/get-products-by-category/' + categoryId, { params: { pageNumber, pageSize } });
  }

  // GET /product/search?name=...&pageNumber=0&pageSize=12
  searchProducts(name: string, pageNumber: number, pageSize: number): Observable<Page<Product>> {
    return this.http.get<Page<Product>>(this.apiUrl + '/search', { params: { name, pageNumber, pageSize } });
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl + '/create', product);
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.patch<Product>(this.apiUrl + '/update-product-by-id/' + id, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/delete-product-by-id/' + id);
  }
}
