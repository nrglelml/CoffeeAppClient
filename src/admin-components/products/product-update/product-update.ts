import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product-service';
import { CategoryService } from '../../../services/category-service';
import { Category } from '../../../models/category';
import { Product } from '../../../models/product';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';
import { ImageUpload } from '../../shared/image-upload/image-upload';

@Component({
  imports: [ReactiveFormsModule,RouterLink,ImageUpload],
  selector: 'app-product-update',
  styleUrl: './product-update.css',
  templateUrl: './product-update.html',
})
export class ProductUpdate implements OnInit {

  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

 categories = signal<Category[]>([]);
  errorMessage = signal('');


   updateForm = this.fb.group({
    id: 0,
    name: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    price: [0, [Validators.required, Validators.min(0.01), Validators.max(100000)]],
    imageUrl: ['', Validators.required],
    categoryId: [0, Validators.min(1)],
  });

  ngOnInit(): void {
    const rowData=history.state?.data as Product | undefined;
    if(!rowData){
      this.router.navigate(['/admin/products'])
      return
    }

    this.updateForm.patchValue(rowData)
    this.categoryService.getAll().subscribe({
      next:(response)=> this.categories.set(response),
      error: (err:HttpErrorResponse) =>this.errorMessage.set(getErrorMessage(err))
    })
  }

update(): void{
  this.errorMessage.set('')

  this.productService.update(this.updateForm.getRawValue()).subscribe({
    next: ()=> this.router.navigate(['/admin/products']),
    error: (err:HttpErrorResponse) =>this.errorMessage.set(getErrorMessage(err))

  })
}


}
