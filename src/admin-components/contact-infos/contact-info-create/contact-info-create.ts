import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ContactInfoService } from '../../../services/contact-info-service';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-contact-info-create',
  styleUrl: './contact-info-create.css',
  templateUrl: './contact-info-create.html',
})
export class ContactInfoCreate {

  private contactService=inject(ContactInfoService)
  private router=inject(Router)
  private fb=inject(NonNullableFormBuilder)

  errorMessage=signal('')


createForm = this.fb.group({

address: ['', [Validators.required, Validators.maxLength(250)]],
phone: ['', [Validators.required, Validators.maxLength(30)]],
email: ['', [Validators.required, Validators.email, Validators.maxLength(256)]],
mapUrl: ['', [Validators.required, Validators.pattern(/^https:\/\/www\.google\.com\/maps\/embed\?.+/)]],
followText: ['', [Validators.required, Validators.maxLength(300)]],
newsletterText: ['', [Validators.required, Validators.maxLength(300)]],
});


    create():void{
      this.errorMessage.set('')

       this.contactService.create(this.createForm.getRawValue()).subscribe({
        next: ()=>this.router.navigate(['/admin/contact-infos']),
        error:(err:HttpErrorResponse) =>this.errorMessage.set(getErrorMessage(err))

       })

    }
}
