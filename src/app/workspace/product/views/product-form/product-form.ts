import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { LucideLoaderCircle } from '@lucide/angular';
import { RouterLink } from '@angular/router';
import { ProductFormGroup } from '../../helpers/product-form.factory';
import { MultiSelect } from '../../../../shared/multi-select/multi-select';
import { TAG_OPTIONS } from '../../../../core/constants/product.constant';

@Component({
  imports: [ReactiveFormsModule, LucideLoaderCircle, RouterLink, MultiSelect],
  selector: 'app-product-form',
  templateUrl: './product-form.html',
})
export class ProductForm {
  @Input({ required: true }) form!: ProductFormGroup;
  @Input() saving = false;
  @Input() title?: string;
  @Input() subtitle?: string;
  @Output() onTagsChange = new EventEmitter<string[]>();

  tagOptions = TAG_OPTIONS;
}
