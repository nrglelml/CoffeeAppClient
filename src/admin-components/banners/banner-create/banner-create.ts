import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ImageUpload } from '../../shared/image-upload/image-upload';
import { BannerService } from '../../../services/banner-service';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule,RouterLink,ImageUpload],
  selector: 'app-banner-create',
  styleUrl: './banner-create.css',
  templateUrl: './banner-create.html',
})
export class BannerCreate {
  
  private bannerService=inject(BannerService)
  private router=inject(Router)
  private fb=inject(NonNullableFormBuilder)

  errorMessage=signal('')


    createForm = this.fb.group({
      title:['',[Validators.required,Validators.maxLength(150)]],
      subTitle:['',[Validators.required,Validators.maxLength(200)]],
      bottomText:['',[Validators.required,Validators.maxLength(200)]],
      imageUrl:['',Validators.required],
    });


    create():void{
      this.errorMessage.set('')

       this.bannerService.create(this.createForm.getRawValue()).subscribe({
        next: ()=>this.router.navigate(['/admin/banners']),
        error:(err:HttpErrorResponse) =>this.errorMessage.set(getErrorMessage(err))

       })

    }
}
