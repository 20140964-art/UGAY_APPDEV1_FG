<<<<<<< HEAD
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from './cart.service';

@Component({
  selector: 'app-cart',
  imports: [RouterModule, CommonModule],
=======
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
>>>>>>> 0f7b501 (First commit - Angular project)
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
<<<<<<< HEAD
  items: any[] = [];

  constructor(private cartService: CartService) {
    this.items = this.cartService.getItems();
=======
  @Input() cart: any[] = [];

  getTotal(): number {
    return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
>>>>>>> 0f7b501 (First commit - Angular project)
  }
}
