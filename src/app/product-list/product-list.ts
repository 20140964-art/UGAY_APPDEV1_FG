import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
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
  }
}
