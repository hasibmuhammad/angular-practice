import { inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

export const PASSWORD_MIN_LENGTH = 6;

export function createSigninForm() {
  return inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
}

export type SignInFormGroup = ReturnType<typeof createSigninForm>;
