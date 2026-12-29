import { Routes } from '@angular/router';
import { Home } from '../ui-components/home/home';
import { Menu } from '../ui-components/menu/menu';
import { UiLayout } from '../layouts/ui-layout/ui-layout';
import { AdminLayout } from '../layouts/admin-layout/admin-layout';
import { CategoryList } from '../admin-components/categories/category-list/category-list';
import { CategoryCreate } from '../admin-components/categories/category-create/category-create';
import { CategoryUpdate } from '../admin-components/categories/category-update/category-update';
import { Login } from '../ui-components/login/login';
import { authGuard } from '../guards/auth-guard';
import { ProductList } from '../admin-components/products/product-list/product-list';
import { ProductCreate } from '../admin-components/products/product-create/product-create';
import { ProductUpdate } from '../admin-components/products/product-update/product-update';

export const routes: Routes = [
  //UI Routes
  {
    path: '',
    component: UiLayout,
    children: [
      { path: '', component: Home },
      { path: 'menu', component: Menu },

    ],
  },
  { path: 'login', component: Login },
  //Admin Routes

  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
       { path: '', redirectTo: 'categories', pathMatch: 'full' },
      { path: 'categories', component: CategoryList },
      { path: 'categories/create', component: CategoryCreate },
      { path: 'categories/update', component: CategoryUpdate },
      { path: 'products', component: ProductList },
      { path: 'products/create', component: ProductCreate },
      { path: 'products/update', component: ProductUpdate },
      { path: '**', redirectTo: 'categories' },
    ],
  },
];
