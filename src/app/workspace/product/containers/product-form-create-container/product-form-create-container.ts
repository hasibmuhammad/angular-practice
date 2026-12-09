import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ProductForm } from '../../views/product-form/product-form';
import { createProductForm } from '../../helpers/product-form.factory';
import { ProductService } from '../../../../core/services/product.service';
import { IProduct } from '../../../../core/models/product.model';
import { toast } from 'ngx-sonner';

@Component({
  imports: [ProductForm],
  selector: 'app-product-form-create-container',
  styleUrl: './product-form-create-container.css',
  templateUrl: './product-form-create-container.html',
})
export class ProductFormCreateContainer {
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);

  form = createProductForm();
  saving = false;

  onTagsChange(tags: string[]) {
    this.form.controls.tags.setValue(tags);
    this.form.controls.tags.markAsDirty();
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log(this.form.getRawValue());
    this.saving = true;
    this.productService.addProduct(this.form.getRawValue() as IProduct).subscribe({
      next: (response) => {
        toast.success('Product added successfully.');
        this.saving = false;
        this.cdr.detectChanges();
      },
      error: () => {
        toast.error('Cannot add product');
      },
    });
    this.form.reset();
  }
}
