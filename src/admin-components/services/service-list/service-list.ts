import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ServiceService } from '../../../services/service-service';
import { Service } from '../../../models/service';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink],
  selector: 'app-service-list',
  styleUrl: './service-list.css',
  templateUrl: './service-list.html',
})
export class ServiceList implements OnInit {

private serviceService=inject(ServiceService)
  private router=inject(Router)

  services = signal<Service[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.serviceService.getAll().subscribe({
      next: (response) => this.services.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: Service): void {
    this.router.navigate(['/admin/services/update'], { state: { data: item } });
  }

 delete(item: Service): void {
    if (!confirm(`"${item.title}" silinsin mi?`)) return;

    this.errorMessage.set('');
    this.serviceService.delete(item.id).subscribe({
      next: () => this.services.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

}
