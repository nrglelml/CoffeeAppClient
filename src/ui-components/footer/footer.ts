import { SlicePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactInfo } from '../../models/contact-info';
import { SocialMedia } from '../../models/social-media';
import { WorkingHour } from '../../models/working-hour';
import { ContactInfoService } from '../../services/contact-info-service';
import { SocialMediaService } from '../../services/social-media-service';
import { SubscriberService } from '../../services/subscriber-service';
import { WorkingHourService } from '../../services/working-hour-service';
import { getErrorMessage } from '../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule, SlicePipe],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer implements OnInit {
  private contactInfoService = inject(ContactInfoService);
  private socialMediaService = inject(SocialMediaService);
  private workingHourService = inject(WorkingHourService);
  private subscriberService = inject(SubscriberService);
  private fb = inject(NonNullableFormBuilder);

  contactInfos = signal<ContactInfo[]>([]);
  socialMedias = signal<SocialMedia[]>([]);
  workingHours = signal<WorkingHour[]>([]);
  message = signal(''); // bülten formunun sonucu

  currentYear = new Date().getFullYear();

  subscribeForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  ngOnInit(): void {
    this.contactInfoService.getAll().subscribe((response) => this.contactInfos.set(response));
    this.socialMediaService.getAll().subscribe((response) => this.socialMedias.set(response));
    this.workingHourService.getAll().subscribe((response) => this.workingHours.set(response));
  }

  subscribe(): void {
    if (this.subscribeForm.invalid) {
      this.message.set('Geçerli bir e-posta adresi girin.');
      return;
    }

    this.message.set('');
    this.subscriberService.create(this.subscribeForm.getRawValue()).subscribe({
      next: () => {
        this.subscribeForm.reset();
        this.message.set('Bültene kaydoldunuz, teşekkürler!');
      },
      error: (err: HttpErrorResponse) => this.message.set(getErrorMessage(err)),
    });
  }
}
