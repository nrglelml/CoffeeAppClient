import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  imports: [RouterLink, RouterOutlet,RouterLinkActive],
  selector: 'app-admin-layout',
  styleUrl: './admin-layout.css',
  templateUrl: './admin-layout.html',
})
export class AdminLayout {

private authService = inject(AuthService);
userName= this.authService.getUserName();
menuOpen = signal(false); // yalnızca mobilde kullanılır

 menuGroups = [
    {
      title: 'Menü',
      items: [
        { label: 'Kategoriler', path: 'categories', icon: 'fa-tags' },
        { label: 'Ürünler', path: 'products', icon: 'fa-coffee' },
      ],
    },
    {
      title: 'Gelenler',
      items: [
        { label: 'Rezervasyonlar', path: 'reservations', icon: 'fa-calendar-check' },
        { label: 'Mesajlar', path: 'contact-messages', icon: 'fa-envelope' },
        { label: 'Aboneler', path: 'subscribers', icon: 'fa-users' },
      ],
    },
    {
      title: 'Site İçeriği',
      items: [
        { label: 'Banner', path: 'banners', icon: 'fa-image' },
        { label: 'Hakkımızda', path: 'abouts', icon: 'fa-store' },
        { label: 'Hizmetler', path: 'services', icon: 'fa-truck' },
        { label: 'Yorumlar', path: 'testimonials', icon: 'fa-comments' },
        { label: 'Kampanyalar', path: 'offers', icon: 'fa-percent' },
      ],
    },
    {
      title: 'Site Bilgileri',
      items: [
        { label: 'İletişim Bilgileri', path: 'contact-infos', icon: 'fa-map-marker-alt' },
        { label: 'Çalışma Saatleri', path: 'working-hours', icon: 'fa-clock' },
        { label: 'Sosyal Medya', path: 'social-medias', icon: 'fa-share-alt' },
      ],
    },
  ];

logout(){
  return this.authService.logout();
}


}
