import { Offer } from './../../../models/offer';
import { Router, RouterLink } from '@angular/router';
import { Component, OnInit, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OfferService } from '../../../services/offer-service';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-offer-update',
  styleUrl: './offer-update.css',
  templateUrl: './offer-update.html',
})
export class OfferUpdate implements OnInit {

private offerService = inject(OfferService);
private router = inject(Router);
private fb = inject(NonNullableFormBuilder);

 errorMessage = signal('');

  updateForm = this.fb.group({
    id: 0,
    type: ['', Validators.required],
    discountText: ['', [Validators.required, Validators.maxLength(50)]],
    title: ['', [Validators.required, Validators.maxLength(150)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    feature1: ['', Validators.maxLength(200)],
    feature2: ['', Validators.maxLength(200)],
    feature3: ['', Validators.maxLength(200)],
  });

 ngOnInit(): void {
    const rowData = history.state?.data as Offer| undefined;

    if (!rowData) {
      this.router.navigate(['/admin/offers']);
      return;
    }

    this.updateForm.patchValue(rowData);
  }


  update(): void {
    this.errorMessage.set('');

    this.offerService.update(this.updateForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/admin/offers']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
