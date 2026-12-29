import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ImageUpload } from '../../shared/image-upload/image-upload';
import { TestimonialService } from '../../../services/testimonial-service';
import { Testimonial } from '../../../models/testimonial';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule, RouterLink, ImageUpload],
  selector: 'app-testimonial-update',
  styleUrl: './testimonial-update.css',
  templateUrl: './testimonial-update.html',
})
export class TestimonialUpdate implements OnInit {

  private testimonialService = inject(TestimonialService);
private router = inject(Router);
private fb = inject(NonNullableFormBuilder);

 errorMessage = signal('');

  updateForm = this.fb.group({
    id: 0,
    clientName: ['', [Validators.required, Validators.maxLength(100)]],
    profession: ['', Validators.maxLength(100)],
    comment: ['', [Validators.required, Validators.maxLength(500)]],
    imageUrl: ['', Validators.required],
  });

 ngOnInit(): void {
    const rowData = history.state?.data as Testimonial| undefined;

    if (!rowData) {
      this.router.navigate(['/admin/testimonials']);
      return;
    }

    this.updateForm.patchValue(rowData);
  }


  update(): void {
    this.errorMessage.set('');

    this.testimonialService.update(this.updateForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/admin/testimonials']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
