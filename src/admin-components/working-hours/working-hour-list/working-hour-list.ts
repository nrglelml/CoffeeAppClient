import { SlicePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { WorkingHour } from '../../../models/working-hour';
import { WorkingHourService } from '../../../services/working-hour-service';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink, SlicePipe],
  selector: 'app-working-hour-list',
  styleUrl: './working-hour-list.css',
  templateUrl: './working-hour-list.html',
})
export class WorkingHourList implements OnInit {
  private workingHourService = inject(WorkingHourService);
  private router = inject(Router);

  workingHours = signal<WorkingHour[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.workingHourService.getAll().subscribe({
      next: (response) => this.workingHours.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: WorkingHour): void {
    this.router.navigate(['/admin/working-hours/update'], { state: { data: item } });
  }

  delete(item: WorkingHour): void {
    if (!confirm(`"${item.dayRange}" silinsin mi?`)) return;

    this.errorMessage.set('');
    this.workingHourService.delete(item.id).subscribe({
      next: () => this.workingHours.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
