import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    this.authService.login(this.email, this.password).subscribe({
      next: user => {
        // the server returns nothing when the email or password is wrong
        if (!user) {
          this.errorMessage = 'الإيميل أو كلمة السر غلط';
          return;
        }
        // admin goes to the dashboard, customers go to the shop
        this.router.navigate([user.role === 'ADMIN' ? '/admin' : '/']);
      },
      error: () => this.errorMessage = 'تعذّر الاتصال بالسيرفر'
    });
  }
}
