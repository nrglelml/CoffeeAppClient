import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreateSubscriber, Subscriber } from '../models/subscriber';

@Injectable({ providedIn: 'root' })
export class SubscriberService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/subscribers/';

  getAll() {
    return this.http.get<Subscriber[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<Subscriber>(this.baseUrl + id);
  }

  create(model: CreateSubscriber) {
    return this.http.post(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete(this.baseUrl + id);
  }
}
