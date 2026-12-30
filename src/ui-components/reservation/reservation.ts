import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Offer } from '../../models/offer';
import { OfferService } from '../../services/offer-service';
import { ReservationService } from '../../services/reservation-service';
import { getErrorMessage } from '../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reservation',
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class Reservation implements OnInit {
  private offerService = inject(OfferService);
  private reservationService = inject(ReservationService);
  private fb = inject(NonNullableFormBuilder);

  offers = signal<Offer[]>([]);
  reservationOffer = computed(() => this.offers().find((x) => x.type === 'Reservation'));


  features = computed(() => {
    const offer = this.reservationOffer();
    return [offer?.feature1, offer?.feature2, offer?.feature3].filter((x) => x);
  });

  successMessage = signal('');
  errorMessage = signal('');

  personOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  reservationForm = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    date: ['', Validators.required],
    time: ['', Validators.required],
    personCount: [0, Validators.min(1)],
  });

  ngOnInit(): void {
    this.offerService.getAll().subscribe((response) => this.offers.set(response));
  }

  create(): void {
    this.successMessage.set('');
    this.errorMessage.set('');

    if (this.reservationForm.invalid) {
      this.errorMessage.set('Lütfen tüm alanları doğru şekilde doldurun.');
      return;
    }

    const { date, time, ...form } = this.reservationForm.getRawValue();

    this.reservationService.create({ ...form, reservationDate: `${date}T${time}:00` }).subscribe({
      next: () => {
        this.reservationForm.reset();
        this.successMessage.set('Rezervasyon talebiniz alındı, teşekkürler!');
      },
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
