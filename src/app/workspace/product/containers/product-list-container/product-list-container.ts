import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductList } from '../../views/product-list/product-list';
import { ProductService } from '../../../../core/services/product.service';
import { toast } from 'ngx-sonner';
import { IFilter, IProduct } from '../../../../core/models/product.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [ProductList, ProductList],
  selector: 'app-product-list-container',
  styleUrl: './product-list-container.css',
  templateUrl: './product-list-container.html',
})
export class ProductListContainer implements OnInit {
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  loading = false;
  error = '';
  products: IProduct[] = [];
  filteredProducts: IProduct[] = [];
  searchTerm = '';
  category = '';
  filters = { category: '', search: '' };

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.filters = {
        search: params['search'] ?? '',
        category: params['category'] ?? '',
      };

      this.applyFilters();
    });
    this.loadProducts();
  }

  onFilterChange(changes: Partial<IFilter>) {
    const queryParams: Record<string, string | null> = {};

    if (changes.search !== undefined) {
      queryParams['search'] = changes.search || null;
    }
    if (changes.category !== undefined) {
      queryParams['category'] = changes.category || null;
    }

    this.router.navigate([], {
      // relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  applyFilters() {
    const search = this.filters.search?.toLowerCase().trim() ?? '';
    const category = this.filters.category?.toLowerCase().trim() ?? '';

    this.filteredProducts = this.products.filter(
      (product) =>
        (!category || product.category.toLowerCase().trim() === category) &&
        product.name.toLowerCase().trim().includes(search),
    );
  }

  loadProducts() {
    this.loading = true;
    this.error = '';

    this.productService.getProducts().subscribe({
      next: (products) => {
        console.log(products);
        // this.products = products;
        this.applyFilters();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Could not load products.';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  onDelete(id: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          toast.success('Product deleted successfully!');
          this.loadProducts();
        },
        error: () => {
          toast.error('Error deleting the product');
        },
      });
    }
  }
}
