import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Subscriber } from '../../../models/subscriber';
import { SubscriberService } from '../../../services/subscriber-service';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [DatePipe],
  selector: 'app-subscriber-list',
  styleUrl: './subscriber-list.css',
  templateUrl: './subscriber-list.html',
})
export class SubscriberList implements OnInit {
  
  private subscriberService = inject(SubscriberService);

  subscribers = signal<Subscriber[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.subscriberService.getAll().subscribe({
      next: (response) => this.subscribers.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  delete(item: Subscriber): void {
    if (!confirm(`"${item.email}" aboneliği silinsin mi?`)) return;

    this.errorMessage.set('');
    this.subscriberService.delete(item.id).subscribe({
      next: () => this.subscribers.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
