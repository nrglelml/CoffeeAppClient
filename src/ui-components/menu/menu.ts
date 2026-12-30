import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Category } from '../../models/category';
import { Product } from '../../models/product';
import { CategoryService } from '../../services/category-service';
import { ProductService } from '../../services/product-service';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu implements OnInit {
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);

  categories = signal<Category[]>([]);
  products = signal<Product[]>([]);

  // Her kategoriyi kendi ürünleriyle eşleştirir, ürünü olmayanı göstermez
  menu = computed(() =>
    this.categories()
      .map((category) => ({
        ...category,
        products: this.products().filter((x) => x.categoryId === category.id),
      }))
      .filter((category) => category.products.length > 0),
  );

  ngOnInit(): void {
    this.categoryService.getAll().subscribe((response) => this.categories.set(response));
    this.productService.getAll().subscribe((response) => this.products.set(response));
  }
}
