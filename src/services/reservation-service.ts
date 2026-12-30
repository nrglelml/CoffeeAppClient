import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreateReservation, Reservation, UpdateReservation } from '../models/reservation';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/reservations/';

  getAll() {
    return this.http.get<Reservation[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<Reservation>(this.baseUrl + id);
  }

  create(model: CreateReservation) {
    return this.http.post(this.baseUrl, model);
  }

  update(model: UpdateReservation) {
    return this.http.put(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete(this.baseUrl + id);
  }
}
