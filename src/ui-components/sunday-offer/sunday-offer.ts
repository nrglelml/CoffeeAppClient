import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Offer } from '../../models/offer';
import { OfferService } from '../../services/offer-service';
import { SubscriberService } from '../../services/subscriber-service';
import { getErrorMessage } from '../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-sunday-offer',
  styleUrl: './sunday-offer.css',
  templateUrl: './sunday-offer.html',
})
export class SundayOffer implements OnInit {
  private offerService = inject(OfferService);
  private subscriberService = inject(SubscriberService);
  private fb = inject(NonNullableFormBuilder);

  offers = signal<Offer[]>([]);
  sundayOffer = computed(() => this.offers().find((x) => x.type === 'Sunday'));
  message = signal('');

  subscribeForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  ngOnInit(): void {
    this.offerService.getAll().subscribe((response) => this.offers.set(response));
  }

  subscribe(): void {
    if (this.subscribeForm.invalid) {
      this.message.set('Geçerli bir e-posta adresi girin.');
      return;
    }

    this.message.set('');
    this.subscriberService.create(this.subscribeForm.getRawValue()).subscribe({
      next: () => {
        this.subscribeForm.reset();
        this.message.set('Kaydınız alındı, teşekkürler!');
      },
      error: (err: HttpErrorResponse) => this.message.set(getErrorMessage(err)),
    });
  }
}
