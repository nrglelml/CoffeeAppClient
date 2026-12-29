import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ImageService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/images/';

  upload(file: File) {
    const formData = new FormData();
    formData.append('file', file); // 'file' adı, API'deki parametreyle aynı olmalı
    return this.http.post<{ imageUrl: string }>(this.baseUrl, formData);
  }
}
