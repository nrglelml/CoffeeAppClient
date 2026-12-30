import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Carousel } from '../carousel/carousel';
import { About } from '../about/about';
import { Services } from '../services/services';
import { Menu } from '../menu/menu';
import { Reservation } from '../reservation/reservation';
import { Testimonial } from '../testimonial/testimonial';
import { SundayOffer } from '../sunday-offer/sunday-offer';

@Component({
  imports: [RouterLink, Carousel, About, Services, Menu, Reservation, Testimonial,SundayOffer],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
