import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductForm } from '../../views/product-form/product-form';
import { createProductForm } from '../../helpers/product-form.factory';
import { ProductService } from '../../../../core/services/product.service';
import { IProduct } from '../../../../core/models/product.model';
import { ActivatedRoute, Router } from '@angular/router';
import { toast } from 'ngx-sonner';

@Component({
  imports: [ProductForm],
  selector: 'app-product-form-edit-container',
  styleUrl: './product-form-edit-container.css',
  templateUrl: './product-form-edit-container.html',
})
export class ProductFormEditContainer implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  private productService = inject(ProductService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  form = createProductForm();
  id = this.route.snapshot.paramMap.get('id');
  saving = false;

  ngOnInit() {
    if (!this.id) return;

    this.productService.getProduct(this.id).subscribe({
      next: (product) => {
        this.form.patchValue(product);
      },
    });
  }

  onSubmit() {
    const id = this.id;
    if (!id) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.productService.updateProduct(id, this.form.getRawValue() as IProduct).subscribe({
      next: (product) => {
        toast.success('Product updated successfully');
        this.saving = false;
        this.router.navigate(['/products']);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.log(error);
      },
    });
  }
}
