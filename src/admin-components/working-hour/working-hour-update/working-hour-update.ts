import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { WorkingHour } from '../../../models/working-hour';
import { WorkingHourService } from '../../../services/working-hour-service';
import { getErrorMessage } from '../../../utils/api-error';
import { toApiTime } from '../../../utils/api-time';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-working-hour-update',
  styleUrl: './working-hour-update.css',
  templateUrl: './working-hour-update.html',
})
export class WorkingHourUpdate implements OnInit {
  private workingHourService = inject(WorkingHourService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  errorMessage = signal('');

  updateForm = this.fb.group({
    id: 0,
    dayRange: ['', [Validators.required, Validators.maxLength(100)]],
    openTime: ['', Validators.required],
    closeTime: ['', Validators.required],
  });

  ngOnInit(): void {
    const rowData = history.state?.data as WorkingHour | undefined;

    if (!rowData) {
      this.router.navigate(['/admin/working-hours']);
      return;
    }

    this.updateForm.patchValue(rowData);
  }

  update(): void {
    this.errorMessage.set('');

    const form = this.updateForm.getRawValue();
    const model = {
      ...form,
      openTime: toApiTime(form.openTime),
      closeTime: toApiTime(form.closeTime),
    };

    this.workingHourService.update(model).subscribe({
      next: () => this.router.navigate(['/admin/working-hours']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
