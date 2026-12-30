import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SocialMediaService } from '../../../services/social-media-service';
import { getErrorMessage } from '../../../utils/api-error';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-social-media-create',
  styleUrl: './social-media-create.css',
  templateUrl: './social-media-create.html',
})
export class SocialMediaCreate {

  private socialService=inject(SocialMediaService)
  private router=inject(Router)
  private fb=inject(NonNullableFormBuilder)

  errorMessage=signal('')


    createForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      url: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
      icon: ['', [Validators.required, Validators.maxLength(100)]],
    });


    create():void{
      this.errorMessage.set('')

       this.socialService.create(this.createForm.getRawValue()).subscribe({
        next: ()=>this.router.navigate(['/admin/social-medias']),
        error:(err:HttpErrorResponse) =>this.errorMessage.set(getErrorMessage(err))

       })

    }
}
