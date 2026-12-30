import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ContactMessage } from '../../../models/contact-message';
import { ContactMessageService } from '../../../services/contact-message-service';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-contact-message-detail',
  styleUrl: './contact-message-detail.css',
  templateUrl: './contact-message-detail.html',
})
export class ContactMessageDetail implements OnInit {
  private contactMessageService = inject(ContactMessageService);
  private router = inject(Router);

  contactMessage = signal<ContactMessage | null>(null);
  errorMessage = signal('');

  ngOnInit(): void {
    const rowData = history.state?.data as ContactMessage | undefined;

    if (!rowData) {
      this.router.navigate(['/admin/contact-messages']);
      return;
    }

    this.contactMessage.set(rowData);

    // Mesaj ilk kez açılıyorsa okundu olarak işaretle
    if (!rowData.isRead) {
      this.setRead(true);
    }
  }

  setRead(isRead: boolean): void {
    const message = this.contactMessage();
    if (!message) return;

    this.errorMessage.set('');
    this.contactMessageService.update({ id: message.id, isRead }).subscribe({
      next: () => this.contactMessage.set({ ...message, isRead }),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
