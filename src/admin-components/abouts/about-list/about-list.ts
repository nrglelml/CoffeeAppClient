import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AboutService } from '../../../services/about-service';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';
import { About } from '../../../models/about';


@Component({
  imports: [RouterLink],
  selector: 'app-about-list',
  styleUrl: './about-list.css',
  templateUrl: './about-list.html',
})
export class AboutList implements OnInit {

  private aboutService=inject(AboutService)
  private router=inject(Router)

  abouts = signal<About[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.aboutService.getAll().subscribe({
      next: (response) =>this.abouts.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: About): void {
    this.router.navigate(['/admin/abouts/update'], { state: { data: item } });
  }

 delete(item: About): void {
    if (!confirm(`"${item.title}" silinsin mi?`)) return;

    this.errorMessage.set('');
    this.aboutService.delete(item.id).subscribe({
      next: () => this.abouts.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }
}
