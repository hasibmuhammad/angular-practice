import { inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

export function createProductForm() {
  return inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['', Validators.required],
    description: [''],
    tags: [[] as string[], Validators.required],
  });
}

export type ProductFormGroup = ReturnType<typeof createProductForm>;
