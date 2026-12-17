import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';
import { API_URL } from './api';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private readonly apiUrl = API_URL + '/order';

  constructor(private http: HttpClient) {}

  createOrder(order: Order): Observable<Order> {
    return this.http.post<Order>(this.apiUrl + '/create', order);
  }

  getUserOrders(userId: number): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl + '/get-user-orders/' + userId);
  }

  // admin page
  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl + '/get-orders');
  }

  // admin page
  updateStatus(id: number, status: string): Observable<Order> {
    return this.http.patch<Order>(this.apiUrl + '/update-order-by-id/' + id, { status });
  }
}
