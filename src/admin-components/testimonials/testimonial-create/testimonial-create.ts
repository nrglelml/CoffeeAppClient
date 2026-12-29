import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ImageUpload } from '../../shared/image-upload/image-upload';
import { TestimonialService } from '../../../services/testimonial-service';
import { getErrorMessage } from '../../../utils/api-error';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule, RouterLink , ImageUpload],
  selector: 'app-testimonial-create',
  styleUrl: './testimonial-create.css',
  templateUrl: './testimonial-create.html',
})
export class TestimonialCreate {

  private testimonialService=inject(TestimonialService)
  private router=inject(Router)
  private fb=inject(NonNullableFormBuilder)

  errorMessage=signal('')


    createForm = this.fb.group({
    clientName: ['', [Validators.required, Validators.maxLength(100)]],
    profession: ['', Validators.maxLength(100)],
    comment: ['', [Validators.required, Validators.maxLength(500)]],
    imageUrl: ['', Validators.required],
    });


    create():void{
      this.errorMessage.set('')

       this.testimonialService.create(this.createForm.getRawValue()).subscribe({
        next: ()=>this.router.navigate(['/admin/testimonials']),
        error:(err:HttpErrorResponse) =>this.errorMessage.set(getErrorMessage(err))

       })

    }
}
