import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ContactInfoService } from '../../../services/contact-info-service';
import { ContactInfo } from '../../../models/contact-info';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink],
  selector: 'app-contact-info-list',
  styleUrl: './contact-info-list.css',
  templateUrl: './contact-info-list.html',
})
export class ContactInfoList implements OnInit {

  private contactService=inject(ContactInfoService)
  private router=inject(Router)

  contacts = signal<ContactInfo[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.contactService.getAll().subscribe({
      next: (response) =>this.contacts.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: ContactInfo): void {
    this.router.navigate(['/admin/contact-infos/update'], { state: { data: item } });
  }

 delete(item: ContactInfo): void {
    if (!confirm(`"${item.address}" silinsin mi?`)) return;

    this.errorMessage.set('');
    this.contactService.delete(item.id).subscribe({
      next: () => this.contacts.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
