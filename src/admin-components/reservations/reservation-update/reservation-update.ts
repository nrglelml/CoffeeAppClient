import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Reservation } from '../../../models/reservation';
import { ReservationService } from '../../../services/reservation-service';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-reservation-update',
  styleUrl: './reservation-update.css',
  templateUrl: './reservation-update.html',
})
export class ReservationUpdate implements OnInit {
  private reservationService = inject(ReservationService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  errorMessage = signal('');

  updateForm = this.fb.group({
    id: 0,
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(256)]],
    personCount: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
    reservationDate: ['', Validators.required],
    status: 0,
  });

  ngOnInit(): void {
    const rowData = history.state?.data as Reservation | undefined;

    if (!rowData) {
      this.router.navigate(['/admin/reservations']);
      return;
    }

    this.updateForm.patchValue(rowData);
  }

  update(): void {
    this.errorMessage.set('');

    this.reservationService.update(this.updateForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/admin/reservations']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
