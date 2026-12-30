import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ImageUpload } from '../../shared/image-upload/image-upload';
import { AboutService } from '../../../services/about-service';
import { getErrorMessage } from '../../../utils/api-error';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule,RouterLink,ImageUpload],
  selector: 'app-about-create',
  styleUrl: './about-create.css',
  templateUrl: './about-create.html',
})
export class AboutCreate {

  private aboutService=inject(AboutService)
  private router=inject(Router)
  private fb=inject(NonNullableFormBuilder)

  errorMessage=signal('')


createForm = this.fb.group({

  title: ['', [Validators.required, Validators.maxLength(150)]],
  storyTitle: ['', [Validators.required, Validators.maxLength(150)]],
  storySubTitle: ['', [Validators.required, Validators.maxLength(300)]],
  storyText: ['', [Validators.required, Validators.maxLength(2000)]],
  visionTitle: ['', [Validators.required, Validators.maxLength(150)]],
  visionText: ['', [Validators.required, Validators.maxLength(2000)]],
  feature1: ['', [Validators.required, Validators.maxLength(200)]],
  feature2: ['', [Validators.required, Validators.maxLength(200)]],
  feature3: ['', [Validators.required, Validators.maxLength(200)]],
  imageUrl: ['', Validators.required],
});


    create():void{
      this.errorMessage.set('')

       this.aboutService.create(this.createForm.getRawValue()).subscribe({
        next: ()=>this.router.navigate(['/admin/abouts']),
        error:(err:HttpErrorResponse) =>this.errorMessage.set(getErrorMessage(err))

       })

    }
}
