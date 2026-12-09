import { inject, Service } from '@angular/core';
import { IProduct } from '../models/product.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

@Service()
export class ProductService {
  router = inject(Router);
  http = inject(HttpClient);
  baseUrl = environment.databaseUrl;

  getProducts() {
    return this.http.get(`${this.baseUrl}/products`);
  }

  addProduct(product: Omit<IProduct, 'id'>) {
    return this.http.post<{ name: string }>(this.baseUrl + '/products.json', product);
  }

  updateProduct(id: string, product: Omit<IProduct, 'id'>) {
    return this.http.patch(`${this.baseUrl}/products/${id}.json`, product);
  }

  getProduct(id: string) {
    return this.http.get(`${this.baseUrl}/products/${id}.json`);
  }

  deleteProduct(id: string) {
    return this.http.delete(`${this.baseUrl}/products/${id}.json`);
  }
}
