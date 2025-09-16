<<<<<<< HEAD
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
=======
import { Component, EventEmitter, Input, Output } from '@angular/core';
>>>>>>> 0f7b501 (First commit - Angular project)
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
<<<<<<< HEAD
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  searchTerm: string = '';
  products = [
    {name: 'Laptop', price: 50000, stock: 10},
    {name: 'Phone', price: 25000, stock: 10},
    {name: 'Headphone', price: 2000, stock: 10},
    {name: 'Camera', price: 10000, stock: 10}
  ];

  get filteredProducts() {
    if (!this.searchTerm) return this.products;
    return this.products.filter(p => p.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
=======
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent {
  @Input() products: any[] = [];
  @Output() addToCart = new EventEmitter<any>();   // ✅ renamed

  searchTerm: string = '';

  get filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  onAdd(product: any) {
    this.addToCart.emit(product);   // ✅ matches output name
>>>>>>> 0f7b501 (First commit - Angular project)
  }
}
