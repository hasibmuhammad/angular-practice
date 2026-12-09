import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { LucideEye, LucideEyeOff, LucidePackage } from '@lucide/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { createSigninForm } from '../helpers/signin-form.factory';
import { AuthService } from '../../../core/services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { toast } from 'ngx-sonner';

@Component({
  imports: [LucideEye, LucideEyeOff, LucidePackage, ReactiveFormsModule, RouterLink],
  selector: 'app-signin',
  styleUrl: './signin.css',
  templateUrl: './signin.html',
})
export class SignIn {
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService);
  signInForm = createSigninForm();

  loading = false;
  showPassword = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.signInForm.invalid) {
      this.signInForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const payload = this.signInForm.getRawValue();
    this.authService.signIn(payload).subscribe({
      next: (response) => {
        console.log(response, this.authService.getAccessToken());
        this.loading = false;
        this.cdr.detectChanges();
        this.router.navigate(['/products']);
      },
      error: (error: HttpErrorResponse) => {
        toast.error(error.error.message);
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}
