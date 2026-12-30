import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ContactMessage } from '../../../models/contact-message';
import { ContactMessageService } from '../../../services/contact-message-service';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [DatePipe],
  selector: 'app-contact-message-list',
  styleUrl: './contact-message-list.css',
  templateUrl: './contact-message-list.html',
})
export class ContactMessageList implements OnInit {
  private contactMessageService = inject(ContactMessageService);
  private router = inject(Router);

  contactMessages = signal<ContactMessage[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.contactMessageService.getAll().subscribe({
      next: (response) => this.contactMessages.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToDetail(item: ContactMessage): void {
    this.router.navigate(['/admin/contact-messages/detail'], { state: { data: item } });
  }

  delete(item: ContactMessage): void {
    if (!confirm(`"${item.subject}" konulu mesaj silinsin mi?`)) return;

    this.errorMessage.set('');
    this.contactMessageService.delete(item.id).subscribe({
      next: () => this.contactMessages.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
