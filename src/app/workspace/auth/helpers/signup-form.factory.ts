import { inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

export const PASSWORD_MIN_LENGTH = 6;

export function createSignupForm() {
  return inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(PASSWORD_MIN_LENGTH)]],
  });
}

export type SignupFormGroup = ReturnType<typeof createSignupForm>;
