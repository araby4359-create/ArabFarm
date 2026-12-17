import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  user: User = { firstName: '', lastName: '', email: '', password: '' };
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  register(): void {
    this.authService.register(this.user).subscribe({
      next: () => {
        // log in directly after creating the account
        this.authService.login(this.user.email, this.user.password!).subscribe(() => this.router.navigate(['/']));
      },
      error: () => this.errorMessage = 'الإيميل ده مستخدم قبل كده أو في مشكلة في البيانات'
    });
  }
}
