import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreateWorkingHour, WorkingHour } from '../models/working-hour';

@Injectable({ providedIn: 'root' })
export class WorkingHourService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/workinghours/';

  getAll() {
    return this.http.get<WorkingHour[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<WorkingHour>(this.baseUrl + id);
  }

  create(model: CreateWorkingHour) {
    return this.http.post(this.baseUrl, model);
  }

  update(model: WorkingHour) {
    return this.http.put(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete(this.baseUrl + id);
  }
}
