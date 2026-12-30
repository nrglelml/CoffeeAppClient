import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ContactMessage, CreateContactMessage, UpdateContactMessage } from '../models/contact-message';

@Injectable({ providedIn: 'root' })
export class ContactMessageService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/contactmessages/';

  getAll() {
    return this.http.get<ContactMessage[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<ContactMessage>(this.baseUrl + id);
  }

  create(model: CreateContactMessage) {
    return this.http.post(this.baseUrl, model);
  }

  update(model: UpdateContactMessage) {
    return this.http.put(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete(this.baseUrl + id);
  }
}
