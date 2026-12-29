import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product-service';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../../models/product';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink,CurrencyPipe],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList implements OnInit {

  private productService=inject(ProductService)
  private router = inject(Router);

  products = signal<Product[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: (response) => this.products.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: Product): void {
    this.router.navigate(['/admin/products/update'], { state: { data: item } });
  }

 delete(item: Product): void {
    if (!confirm(`"${item.name}" silinsin mi?`)) return;

    this.errorMessage.set('');
    this.productService.delete(item.id).subscribe({
      next: () => this.products.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }



}
