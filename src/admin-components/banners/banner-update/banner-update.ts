import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ImageUpload } from '../../shared/image-upload/image-upload';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BannerService } from '../../../services/banner-service';
import { Banner } from '../../../models/banner';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink,ImageUpload,ReactiveFormsModule],
  selector: 'app-banner-update',
  styleUrl: './banner-update.css',
  templateUrl: './banner-update.html',
})
export class BannerUpdate implements OnInit {
  

private bannerService = inject(BannerService);
private router = inject(Router);
private fb = inject(NonNullableFormBuilder);

 errorMessage = signal('');

  updateForm = this.fb.group({
    id: 0,
     title:['',[Validators.required,Validators.maxLength(150)]],
     subTitle:['',[Validators.required,Validators.maxLength(200)]],
     bottomText:['',[Validators.required,Validators.maxLength(200)]],
     imageUrl:['',Validators.required],
  });

 ngOnInit(): void {
    const rowData = history.state?.data as Banner| undefined;

    if (!rowData) {
      this.router.navigate(['/admin/banners']);
      return;
    }

    this.updateForm.patchValue(rowData);
  }


  update(): void {
    this.errorMessage.set('');

    this.bannerService.update(this.updateForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/admin/banners']),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
