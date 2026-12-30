import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ImageUpload } from '../../shared/image-upload/image-upload';
import { AboutService } from '../../../services/about-service';
import { About } from '../../../models/about';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [ReactiveFormsModule,RouterLink,ImageUpload],
  selector: 'app-about-update',
  styleUrl: './about-update.css',
  templateUrl: './about-update.html',
})
export class AboutUpdate implements OnInit {

private aboutService = inject(AboutService);
private router = inject(Router);
private fb = inject(NonNullableFormBuilder);

 errorMessage = signal('');

  updateForm = this.fb.group({
    id: 0,
  title: ['', [Validators.required, Validators.maxLength(150)]],
  storyTitle: ['', [Validators.required, Validators.maxLength(150)]],
  storySubTitle: ['', [Validators.required, Validators.maxLength(300)]],
  storyText: ['', [Validators.required, Validators.maxLength(2000)]],
  visionTitle: ['', [Validators.required, Validators.maxLength(150)]],
  visionText: ['', [Validators.required, Validators.maxLength(2000)]],
  feature1: ['', [Validators.required, Validators.maxLength(200)]],
  feature2: ['', [Validators.required, Validators.maxLength(200)]],
  feature3: ['', [Validators.required, Validators.maxLength(200)]],
  imageUrl: ['', Validators.required],
  });

 ngOnInit(): void {
    const rowData = history.state?.data as About| undefined;

    if (!rowData) {
      this.router.navigate(['/admin/abouts']);
      return;
    }

    this.updateForm.patchValue(rowData);
  }


  update(): void {
    this.errorMessage.set('');

    this.aboutService.update(this.updateForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/admin/abouts']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
