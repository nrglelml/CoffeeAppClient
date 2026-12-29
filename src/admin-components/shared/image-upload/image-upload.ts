import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, output, signal } from '@angular/core';
import { ImageService } from '../../../services/image-service';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [],
  selector: 'app-image-upload',
  styleUrl: './image-upload.css',
  templateUrl: './image-upload.html',
})
export class ImageUpload {
  private imageService = inject(ImageService);

  imageUrl = input(''); // formdaki mevcut görsel
  uploaded = output<string>(); // yükleme bitince yeni adresi forma verir

  uploading = signal(false);
  errorMessage = signal('');

  onFileSelected(event: Event): void {
    const fileInput = event.target as HTMLInputElement;
    const file = fileInput.files?.[0];
    if (!file) return;

    this.errorMessage.set('');

    if (file.size > 2 * 1024 * 1024) {
      this.errorMessage.set('Görsel en fazla 2 MB olabilir.');
      fileInput.value = '';
      return;
    }

    this.uploading.set(true);
    this.imageService.upload(file).subscribe({
      next: (response) => {
        this.uploading.set(false);
        this.uploaded.emit(response.imageUrl);
      },
      error: (err: HttpErrorResponse) => {
        this.uploading.set(false);
        this.errorMessage.set(getErrorMessage(err));
        fileInput.value = '';
      },
    });
  }
}
