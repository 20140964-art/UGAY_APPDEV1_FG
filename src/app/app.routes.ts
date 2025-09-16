import { Routes } from '@angular/router';
<<<<<<< HEAD
import { Cart } from './cart/cart';
import { ProductList } from './product-list/product-list';

export const routes: Routes = [
  {path: '', component: ProductList},
  {path: 'cart', component: Cart},
  {path: 'product-list', component: ProductList},
  {path: 'product-list/:id', component: ProductList}
=======
import { App } from './app';

export const routes: Routes = [
  { path: '', component: App }
>>>>>>> 0f7b501 (First commit - Angular project)
];
