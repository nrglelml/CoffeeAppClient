import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../models/category';
import { CategoryService } from '../../../services/category-service';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink],
  selector: 'app-category-list',
  styleUrl: './category-list.css',
  templateUrl: './category-list.html',
})
export class CategoryList implements OnInit {

private categoryService = inject(CategoryService);
private router = inject(Router);

// categories:Category[];

// getCategories(){

//   this.categoryService.getAll().subscribe({
//     next: (value) =>this.categories =value,

//     error: (err) => console.log(err)
//   })


// }

categories = signal<Category[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.categoryService.getAll().subscribe({
      next: (response) => this.categories.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: Category): void {
    this.router.navigate(['/admin/categories/update'], { state: { data: item } });
  }

 delete(item: Category): void {
    if (!confirm(`"${item.name}" silinsin mi?`)) return;

    this.errorMessage.set('');
    this.categoryService.delete(item.id).subscribe({
      next: () => this.categories.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }






}
