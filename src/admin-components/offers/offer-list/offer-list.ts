import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { OfferService } from '../../../services/offer-service';
import { Offer } from '../../../models/offer';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink],
  selector: 'app-offer-list',
  styleUrl: './offer-list.css',
  templateUrl: './offer-list.html',
})
export class OfferList implements OnInit {

  private offerService=inject(OfferService)
  private router=inject(Router)

  offers = signal<Offer[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.offerService.getAll().subscribe({
      next: (response) => this.offers.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: Offer): void {
    this.router.navigate(['/admin/offers/update'], { state: { data: item } });
  }

 delete(item: Offer): void {
    if (!confirm(`"${item.title}" silinsin mi?`)) return;

    this.errorMessage.set('');
    this.offerService.delete(item.id).subscribe({
      next: () => this.offers.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
