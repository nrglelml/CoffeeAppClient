import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SocialMediaService } from '../../../services/social-media-service';
import { SocialMedia } from '../../../models/social-media';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-social-media-update',
  styleUrl: './social-media-update.css',
  templateUrl: './social-media-update.html',
})
export class SocialMediaUpdate implements OnInit {

private socialService = inject(SocialMediaService);
private router = inject(Router);
private fb = inject(NonNullableFormBuilder);

 errorMessage = signal('');

  updateForm = this.fb.group({
    id: 0,
    name: ['', [Validators.required, Validators.maxLength(50)]],
    url: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
    icon: ['', [Validators.required, Validators.maxLength(100)]],
  });

 ngOnInit(): void {
    const rowData = history.state?.data as SocialMedia| undefined;

    if (!rowData) {
      this.router.navigate(['/admin/social-medias']);
      return;
    }

    this.updateForm.patchValue(rowData);
  }


  update(): void {
    this.errorMessage.set('');

    this.socialService.update(this.updateForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/admin/social-medias']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
