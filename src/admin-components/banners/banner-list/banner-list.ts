import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BannerService } from '../../../services/banner-service';
import { Banner } from '../../../models/banner';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink],
  selector: 'app-banner-list',
  styleUrl: './banner-list.css',
  templateUrl: './banner-list.html',
})
export class BannerList implements OnInit {

  private bannerService=inject(BannerService)
  private router=inject(Router)

  banners = signal<Banner[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.bannerService.getAll().subscribe({  
      next: (response) => this.banners.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: Banner): void {
    this.router.navigate(['/admin/banners/update'], { state: { data: item } });
  }

 delete(item: Banner): void {
    if (!confirm(`"${item.title}" silinsin mi?`)) return;

    this.errorMessage.set('');
    this.bannerService.delete(item.id).subscribe({
      next: () => this.banners.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}

