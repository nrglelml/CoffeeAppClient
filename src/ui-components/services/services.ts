import { Component, inject, OnInit, signal } from '@angular/core';
import { Service } from '../../models/service';
import { ServiceService } from '../../services/service-service';

@Component({
  imports: [],
  selector: 'app-services',
  styleUrl: './services.css',
  templateUrl: './services.html',
})
export class Services implements OnInit {
  private serviceService = inject(ServiceService);

  services = signal<Service[]>([]);

  ngOnInit(): void {
    this.serviceService.getAll().subscribe((response) => this.services.set(response));
  }
}
