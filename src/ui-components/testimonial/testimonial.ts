import { afterRenderEffect, Component, ElementRef, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Testimonial as TestimonialModel } from '../../models/testimonial';
import { TestimonialService } from '../../services/testimonial-service';

declare const $: any;

@Component({
  imports: [],
  selector: 'app-testimonial',
  styleUrl: './testimonial.css',
  templateUrl: './testimonial.html',
})
export class Testimonial implements OnInit, OnDestroy {
  private testimonialService = inject(TestimonialService);
  private el = inject(ElementRef);

  testimonials = signal<TestimonialModel[]>([]);

  constructor() {
    // Yorumlar ekrana basıldıktan sonra owl carousel'i kurar
    afterRenderEffect(() => {
      const count = this.testimonials().length;
      if (count > 0) this.startCarousel(count);
    });
  }

  ngOnInit(): void {
    this.testimonialService.getAll().subscribe((response) => this.testimonials.set(response));
  }

  ngOnDestroy(): void {
    $(this.el.nativeElement).find('.testimonial-carousel').trigger('destroy.owl.carousel');
  }

  private startCarousel(count: number): void {
    const loop = count > 2; // az yorum varken aynı yorum tekrar etmesin

    $(this.el.nativeElement).find('.testimonial-carousel').owlCarousel({
      autoplay: true,
      smartSpeed: 1500,
      margin: 30,
      dots: true,
      loop: loop,
      center: loop,
      responsive: {
        0: { items: 1 },
        768: { items: 2 },
        992: { items: 3 },
      },
    });
  }
}
