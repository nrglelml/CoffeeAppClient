import { AfterViewInit, Component, ElementRef, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Banner } from '../../models/banner';
import { BannerService } from '../../services/banner-service';

declare const $: any;

@Component({
  imports: [],
  selector: 'app-carousel',
  styleUrl: './carousel.css',
  templateUrl: './carousel.html',
})
export class Carousel implements OnInit, AfterViewInit, OnDestroy {
  private bannerService = inject(BannerService);
  private el = inject(ElementRef);

  banners = signal<Banner[]>([]);

  ngOnInit(): void {
    this.bannerService.getAll().subscribe((response) => this.banners.set(response));
  }

  ngAfterViewInit(): void {
    $(this.el.nativeElement).find('.carousel').carousel({ interval: 5000, ride: 'carousel' });
  }

  ngOnDestroy(): void {
    $(this.el.nativeElement).find('.carousel').carousel('dispose');
  }
}
