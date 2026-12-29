import { HttpErrorResponse } from '@angular/common/http';
import { OfferService } from './../../../services/offer-service';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-offer-create',
  styleUrl: './offer-create.css',
  templateUrl: './offer-create.html',
})
export class OfferCreate {

  private offerService=inject(OfferService)
  private router=inject(Router)
  private fb=inject(NonNullableFormBuilder)

  errorMessage=signal('')


    createForm = this.fb.group({
    type: ['', Validators.required],
    discountText: ['', [Validators.required, Validators.maxLength(50)]],
    title: ['', [Validators.required, Validators.maxLength(150)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    feature1: ['', Validators.maxLength(200)],
    feature2: ['', Validators.maxLength(200)],
    feature3: ['', Validators.maxLength(200)],
    });


    create():void{
      this.errorMessage.set('')

       this.offerService.create(this.createForm.getRawValue()).subscribe({
        next: ()=>this.router.navigate(['/admin/offers']),
        error:(err:HttpErrorResponse) =>this.errorMessage.set(getErrorMessage(err))

       })

    }
}
