import { Component, Input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { LucideLoaderCircle } from '@lucide/angular';
import { RouterLink } from '@angular/router';
import { ProductFormGroup } from '../../helpers/product-form.factory';

@Component({
  imports: [ReactiveFormsModule, LucideLoaderCircle, RouterLink],
  selector: 'app-product-form',
  templateUrl: './product-form.html',
})
export class ProductForm {
  @Input({ required: true }) form!: ProductFormGroup;
  @Input() saving = false;
  @Input() title?: string;
  @Input() subtitle?: string;
}
