import { Routes } from '@angular/router';
import { Layout } from './shared/layout/layout';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    canActivate: [guestGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'signin' },
      {
        path: 'signin',
        loadComponent: () => import('./workspace/auth/signin/signin').then((m) => m.SignIn),
      },
      {
        path: 'signup',
        loadComponent: () => import('./workspace/auth/signup/signup').then((m) => m.Signup),
      },
    ],
  },
  {
    path: '',
    component: Layout,
    canActivateChild: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'products' },
      {
        path: 'products',
        loadComponent: () =>
          import('./workspace/product/containers/product-list-container/product-list-container').then(
            (m) => m.ProductListContainer,
          ),
      },
      {
        path: 'products/add',
        loadComponent: () =>
          import('./workspace/product/containers/product-form-create-container/product-form-create-container').then(
            (m) => m.ProductFormCreateContainer,
          ),
      },
      {
        path: 'products/edit/:id',
        loadComponent: () =>
          import('./workspace/product/containers/product-form-edit-container/product-form-edit-container').then(
            (m) => m.ProductFormEditContainer,
          ),
      },
    ],
  },
  { path: '**', redirectTo: 'products' },
];
