import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { LucideEye, LucideEyeOff, LucidePackage } from '@lucide/angular';
import { Router, RouterLink } from '@angular/router';
import { createSignupForm } from '../helpers/signup-form.factory';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { toast } from 'ngx-sonner';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [LucidePackage, RouterLink, ReactiveFormsModule, LucideEyeOff, LucideEye],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService);
  signupForm = createSignupForm();

  loading = false;
  showPassword = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    const payload = this.signupForm.getRawValue();
    this.authService.signup(payload).subscribe({
      next: (response) => {
        toast.success(response.message);
        this.loading = false;
        this.cdr.detectChanges();
        this.signupForm.reset();
        this.router.navigate(['auth/signin']);
      },
      error: (error: HttpErrorResponse) => {
        toast.error(error.error.message);
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}
