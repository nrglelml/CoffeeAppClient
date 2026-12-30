import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { ContactInfo } from '../../models/contact-info';
import { ContactInfoService } from '../../services/contact-info-service';
import { ContactMessageService } from '../../services/contact-message-service';
import { getErrorMessage } from '../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact implements OnInit {
  private contactInfoService = inject(ContactInfoService);
  private contactMessageService = inject(ContactMessageService);
  private sanitizer = inject(DomSanitizer);
  private fb = inject(NonNullableFormBuilder);

  contactInfos = signal<ContactInfo[]>([]);
  successMessage = signal('');
  errorMessage = signal('');

  
  mapUrl = computed(() => {
    const url = this.contactInfos()[0]?.mapUrl;
    return url?.startsWith('https://www.google.com/maps/embed?')
      ? this.sanitizer.bypassSecurityTrustResourceUrl(url)
      : null;
  });

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.maxLength(150)]],
    content: ['', [Validators.required, Validators.maxLength(2000)]],
  });

  ngOnInit(): void {
    this.contactInfoService.getAll().subscribe((response) => this.contactInfos.set(response));
  }

  send(): void {
    this.successMessage.set('');
    this.errorMessage.set('');

    if (this.contactForm.invalid) {
      this.errorMessage.set('Lütfen tüm alanları doğru şekilde doldurun.');
      return;
    }

    this.contactMessageService.create(this.contactForm.getRawValue()).subscribe({
      next: () => {
        this.contactForm.reset();
        this.successMessage.set('Mesajınız gönderildi, teşekkürler!');
      },
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
