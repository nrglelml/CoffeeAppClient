import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SocialMediaService } from '../../../services/social-media-service';
import { SocialMedia } from '../../../models/social-media';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink],
  selector: 'app-social-media-list',
  styleUrl: './social-media-list.css',
  templateUrl: './social-media-list.html',
})
export class SocialMediaList implements OnInit {
  private socialService=inject(SocialMediaService)
  private router=inject(Router)

  medias = signal<SocialMedia[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.socialService.getAll().subscribe({
      next: (response) => this.medias.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: SocialMedia): void {
    this.router.navigate(['/admin/social-medias/update'], { state: { data: item } });
  }

 delete(item: SocialMedia): void {
    if (!confirm(`"${item.name}" silinsin mi?`)) return;

    this.errorMessage.set('');
    this.socialService.delete(item.id).subscribe({
      next: () => this.medias.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
