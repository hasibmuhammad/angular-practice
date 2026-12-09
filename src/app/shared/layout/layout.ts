import { Component, inject, signal } from '@angular/core';
import {
  LucideBoxes,
  LucideChevronRight,
  LucideList,
  LucideLogOut,
  LucidePackage,
  LucidePlus,
} from '@lucide/angular';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  imports: [
    LucideBoxes,
    LucideChevronRight,
    LucideList,
    LucideLogOut,
    LucidePackage,
    LucidePlus,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
  ],
  selector: 'app-layout',
  styleUrl: './layout.css',
  templateUrl: './layout.html',
})
export class Layout {
  private router = inject(Router);
  private authService = inject(AuthService);

  productsOpen = signal(true);

  toggleProducts() {
    this.productsOpen.update((open) => !open);
  }

  onLogOut() {
    this.authService.logout().subscribe({
      next: () => {
        this.authService.clearSession();
        this.router.navigate(['/auth/signin']);
      },
    });
  }
}
