import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User } from '../models/user.model';
import { API_URL } from './api';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = API_URL + '/user';

  constructor(private http: HttpClient) {}

  // POST /user/create
  register(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl + '/create', user);
  }

  // POST /user/login  -> returns the user, or nothing (null) if the email or password is wrong
  login(email: string, password: string): Observable<User> {
    return this.http.post<User>(this.apiUrl + '/login', { email, password }).pipe(
      // keep the logged-in user in the browser
      tap(user => {
        if (user) {
          localStorage.setItem('af-user', JSON.stringify(user));
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('af-user');
  }

  getCurrentUser(): User | null {
    const saved = localStorage.getItem('af-user');
    return saved ? JSON.parse(saved) : null;
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  isAdmin(): boolean {
    return this.getCurrentUser()?.role === 'ADMIN';
  }
}
