import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TestimonialService } from '../../../services/testimonial-service';
import { Testimonial } from '../../../models/testimonial';
import { HttpErrorResponse } from '@angular/common/http';
import { getErrorMessage } from '../../../utils/api-error';

@Component({
  imports: [RouterLink],
  selector: 'app-testimonial-list',
  styleUrl: './testimonial-list.css',
  templateUrl: './testimonial-list.html',
})
export class TestimonialList implements OnInit {


private testimonialService=inject(TestimonialService)
  private router=inject(Router)

  testimonials = signal<Testimonial[]>([]);
  errorMessage = signal('');

  ngOnInit(): void {
    this.testimonialService.getAll().subscribe({
      next: (response) => this.testimonials.set(response),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

  goToUpdate(item: Testimonial): void {
    this.router.navigate(['/admin/testimonials/update'], { state: { data: item } });
  }

 delete(item: Testimonial): void {
    if (!confirm(`"${item.clientName}" adlı müşterinin yorumu silinsin mi?`)) return;

    this.errorMessage.set('');
    this.testimonialService.delete(item.id).subscribe({
      next: () => this.testimonials.update((list) => list.filter((x) => x.id !== item.id)),
      error: (err: HttpErrorResponse) => this.errorMessage.set(getErrorMessage(err)),
    });
  }

}
