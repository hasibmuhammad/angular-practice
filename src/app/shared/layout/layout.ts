import { Component, signal } from '@angular/core';
import {
  LucideBoxes,
  LucideChevronRight,
  LucideList,
  LucideLogOut,
  LucidePackage,
  LucidePlus,
} from '@lucide/angular';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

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
  productsOpen = signal(true);

  toggleProducts() {
    this.productsOpen.update((open) => !open);
  }
}
