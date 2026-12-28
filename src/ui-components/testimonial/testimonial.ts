import { AfterViewInit, Component, ElementRef, inject, OnDestroy } from '@angular/core';

declare const $: any;

@Component({
  imports: [],
  selector: 'app-testimonial',
  styleUrl: './testimonial.css',
  templateUrl: './testimonial.html',
})
export class Testimonial implements AfterViewInit, OnDestroy {
  private el = inject(ElementRef);

  // Şablondaki main.js'te olan owl carousel kurulumu
  ngAfterViewInit(): void {
    $(this.el.nativeElement).find('.testimonial-carousel').owlCarousel({
      autoplay: true,
      smartSpeed: 1500,
      margin: 30,
      dots: true,
      loop: true,
      center: true,
      responsive: {
        0: { items: 1 },
        576: { items: 1 },
        768: { items: 2 },
        992: { items: 3 },
      },
    });
  }

  ngOnDestroy(): void {
    $(this.el.nativeElement).find('.testimonial-carousel').trigger('destroy.owl.carousel');
  }
}
