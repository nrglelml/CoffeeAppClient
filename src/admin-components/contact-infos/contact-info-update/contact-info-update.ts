import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ContactInfoService } from '../../../services/contact-info-service';
import { ContactInfo } from '../../../models/contact-info';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-contact-info-update',
  styleUrl: './contact-info-update.css',
  templateUrl: './contact-info-update.html',
})
export class ContactInfoUpdate implements OnInit {

private contactService = inject(ContactInfoService);
private router = inject(Router);
private fb = inject(NonNullableFormBuilder);

 errorMessage = signal('');

  updateForm = this.fb.group({
    id: 0,
    address: ['', [Validators.required, Validators.maxLength(250)]],
    phone: ['', [Validators.required, Validators.maxLength(30)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(256)]],
    mapUrl: ['', [Validators.required, Validators.pattern(/^https:\/\/www\.google\.com\/maps\/embed\?.+/)]],
    followText: ['', [Validators.required, Validators.maxLength(300)]],
    newsletterText: ['', [Validators.required, Validators.maxLength(300)]],
  });

 ngOnInit(): void {
    const rowData = history.state?.data as ContactInfo| undefined;

    if (!rowData) {
      this.router.navigate(['/admin/contact-infos']);
      return;
    }

    this.updateForm.patchValue(rowData);
  }


  update(): void {
    this.errorMessage.set('');

    this.contactService.update(this.updateForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/admin/contact-infos']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
