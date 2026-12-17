import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../models/category.model';
import { API_URL } from './api';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private readonly apiUrl = API_URL + '/category';

  constructor(private http: HttpClient) {}

  // GET /category/get-categories
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.apiUrl + '/get-categories');
  }
}
