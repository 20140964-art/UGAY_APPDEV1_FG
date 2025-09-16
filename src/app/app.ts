import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
<<<<<<< HEAD

=======
import { CommonModule } from '@angular/common';
import { Cart } from './cart/cart';
import { ProductListComponent } from './product-list/product-list'; // ✅ import your product list
>>>>>>> 0f7b501 (First commit - Angular project)

@Component({
  selector: 'app-root',
  standalone: true,
<<<<<<< HEAD
  imports: [RouterOutlet, RouterModule],
=======
  imports: [CommonModule, RouterModule, Cart, ProductListComponent], // ✅ include here
>>>>>>> 0f7b501 (First commit - Angular project)
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('APPDEV1_FG_EXAM');
<<<<<<< HEAD
  searchTerm: string = '';

  onSearch(term: string) {
    this.searchTerm = term;
=======

  products = [
    { name: 'Laptop', price: 50000, stock: 10 },
    { name: 'Phone', price: 25000, stock: 10 },
    { name: 'Headphone', price: 2000, stock: 10 },
    { name: 'Camera', price: 10000, stock: 10 }
  ];

  cart: any[] = [];

  addToCart(product: any) {
    const existing = this.cart.find(item => item.name === product.name);

    if (existing) {
      if (product.stock > 0) {
        existing.quantity++;
        product.stock--;
      }
    } else {
      if (product.stock > 0) {
        this.cart.push({ name: product.name, price: product.price, quantity: 1 });
        product.stock--;
      }
    }
>>>>>>> 0f7b501 (First commit - Angular project)
  }
}
