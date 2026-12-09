import { Component, EventEmitter, Input, Output } from '@angular/core';
import { LucideLoaderCircle, LucidePackageOpen, LucidePlus } from '@lucide/angular';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { IFilter, IProduct } from '../../../../core/models/product.model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  imports: [LucideLoaderCircle, RouterLink, LucidePlus, LucidePackageOpen, CurrencyPipe],
})
export class ProductList {
  @Input({ required: true }) products: IProduct[] = [];
  @Input() loading: boolean = false;
  @Output() deleted = new EventEmitter<string>();
  @Input() search = '';
  @Input() category = '';
  @Output() filterChanged = new EventEmitter<IFilter>();
}
