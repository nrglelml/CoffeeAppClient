import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ServiceService } from '../../../services/service-service';
import { ImageUpload } from '../../shared/image-upload/image-upload';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule,RouterLink,ImageUpload],
  selector: 'app-service-create',
  styleUrl: './service-create.css',
  templateUrl: './service-create.html',
})
export class ServiceCreate {

  private serviceService=inject(ServiceService)
  private router=inject(Router)
  private fb=inject(NonNullableFormBuilder)

  errorMessage=signal('')


    createForm = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    icon: ['', [Validators.required, Validators.maxLength(100)]],
    imageUrl: ['', Validators.required],
    });


    create():void{
      this.errorMessage.set('')

       this.serviceService.create(this.createForm.getRawValue()).subscribe({
        next: ()=>this.router.navigate(['/admin/services']),
        error:(err:HttpErrorResponse) =>this.errorMessage.set(getErrorMessage(err))

       })

    }
}
