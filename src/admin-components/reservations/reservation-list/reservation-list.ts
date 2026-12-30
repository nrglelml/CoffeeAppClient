import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Reservation } from '../../../models/reservation';
import { ReservationService } from '../../../services/reservation-service';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [DatePipe],
  selector: 'app-reservation-list',
  styleUrl: './reservation-list.css',
  templateUrl: './reservation-list.html',
})
export class ReservationList implements OnInit {
  private reservationService = inject(ReservationService);
  private router = inject(Router);

  reservations = signal<Reservation[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.reservationService.getAll().subscribe({
      next: (response) => this.reservations.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: Reservation): void {
    this.router.navigate(['/admin/reservations/update'], { state: { data: item } });
  }

  delete(item: Reservation): void {
    if (!confirm(`"${item.name}" adına yapılan rezervasyon silinsin mi?`)) return;

    this.errorMessage.set('');
    this.reservationService.delete(item.id).subscribe({
      next: () => this.reservations.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
