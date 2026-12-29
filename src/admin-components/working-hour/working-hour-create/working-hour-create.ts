import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { WorkingHourService } from '../../../services/working-hour-service';
import { getErrorMessage } from '../../../utils/api-error';
import { toApiTime } from '../../../utils/api-time';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-working-hour-create',
  styleUrl: './working-hour-create.css',
  templateUrl: './working-hour-create.html',
})
export class WorkingHourCreate {
  private workingHourService = inject(WorkingHourService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  errorMessage = signal('');

  createForm = this.fb.group({
    dayRange: ['', [Validators.required, Validators.maxLength(100)]],
    openTime: ['', Validators.required],
    closeTime: ['', Validators.required],
  });

  create(): void {
    this.errorMessage.set('');

    const form = this.createForm.getRawValue();
    const model = {
      ...form,
      openTime: toApiTime(form.openTime),
      closeTime: toApiTime(form.closeTime),
    };

    this.workingHourService.create(model).subscribe({
      next: () => this.router.navigate(['/admin/working-hours']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
