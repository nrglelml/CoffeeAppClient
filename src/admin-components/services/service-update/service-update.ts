import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ImageUpload } from '../../shared/image-upload/image-upload';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServiceService } from '../../../services/service-service';
import { Service } from '../../../models/service';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink, ImageUpload, ReactiveFormsModule],
  selector: 'app-service-update',
  styleUrl: './service-update.css',
  templateUrl: './service-update.html',
})
export class ServiceUpdate implements OnInit {

private serviceService = inject(ServiceService);
private router = inject(Router);
private fb = inject(NonNullableFormBuilder);

 errorMessage = signal('');

  updateForm = this.fb.group({
    id: 0,
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    icon: ['', [Validators.required, Validators.maxLength(100)]],
    imageUrl: ['', Validators.required],
  });

 ngOnInit(): void {
    const rowData = history.state?.data as Service| undefined;

    if (!rowData) {
      this.router.navigate(['/admin/services']);
      return;
    }

    this.updateForm.patchValue(rowData);
  }


  update(): void {
    this.errorMessage.set('');

    this.serviceService.update(this.updateForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/admin/services']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
