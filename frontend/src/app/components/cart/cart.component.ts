import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html'
})
export class CartComponent {

  phone = '';
  address = '';
  message = '';
  errorMessage = '';

  constructor(
    public cartService: CartService,
    public authService: AuthService,
    private orderService: OrderService,
    private router: Router
  ) {}

  checkout(): void {
    // only logged-in users can order
    const user = this.authService.getCurrentUser();
    if (!user) {
      this.router.navigate(['/login']);
      return;
    }

    const order: Order = {
      user: { id: user.id! },   // @ManyToOne: we send the user as {"id": 5}
      phone: this.phone,
      address: this.address,
      totalPrice: this.cartService.getTotal()
    };

    // POST /order/create
    this.orderService.createOrder(order).subscribe({
      next: () => {
        this.message = `تم تسجيل طلبك بنجاح. الإجمالي ${this.cartService.getTotal()} EGP`;
        this.cartService.clear();
      },
      error: err => {
        console.error(err);
        this.errorMessage = 'حصلت مشكلة في إرسال الطلب، حاول تاني.';
      }
    });
  }
}
