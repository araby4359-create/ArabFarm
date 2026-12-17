import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Category } from '../../models/category.model';
import { CategoryService } from '../../services/category.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  categories: Category[] = [];
  menuOpen = false;
  megaOpen = false;
  searchOpen = false;
  searchText = '';
  popular = ['رشاشة', 'بذور', 'سماد', 'بيتموس', 'مقص'];

  constructor(
    private categoryService: CategoryService,
    public cartService: CartService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe({
      next: data => this.categories = data,
      error: err => console.error('Could not load categories', err)
    });
  }

  pick(code: string): void {
    this.menuOpen = false;
    this.megaOpen = false;
    this.router.navigate(['/'], { queryParams: { cat: code }, fragment: 'shop' });
  }

  search(text: string): void {
    this.searchOpen = false;
    this.router.navigate(['/'], { queryParams: { q: text.trim() }, fragment: 'shop' });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
