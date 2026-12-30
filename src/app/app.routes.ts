import { Routes } from '@angular/router';
import { Home } from '../ui-components/home/home';
import { Menu } from '../ui-components/menu/menu';
import { UiLayout } from '../layouts/ui-layout/ui-layout';
import { AdminLayout } from '../layouts/admin-layout/admin-layout';
import { CategoryList } from '../admin-components/categories/category-list/category-list';
import { CategoryCreate } from '../admin-components/categories/category-create/category-create';
import { CategoryUpdate } from '../admin-components/categories/category-update/category-update';
import { Login } from '../ui-components/login/login';
import { authGuard } from '../guards/auth-guard';
import { ProductList } from '../admin-components/products/product-list/product-list';
import { ProductCreate } from '../admin-components/products/product-create/product-create';
import { ProductUpdate } from '../admin-components/products/product-update/product-update';
import { BannerList } from '../admin-components/banners/banner-list/banner-list';
import { BannerCreate } from '../admin-components/banners/banner-create/banner-create';
import { BannerUpdate } from '../admin-components/banners/banner-update/banner-update';
import { ServiceList } from '../admin-components/services/service-list/service-list';
import { ServiceCreate } from '../admin-components/services/service-create/service-create';
import { ServiceUpdate } from '../admin-components/services/service-update/service-update';
import { TestimonialCreate } from '../admin-components/testimonials/testimonial-create/testimonial-create';
import { TestimonialUpdate } from '../admin-components/testimonials/testimonial-update/testimonial-update';
import { TestimonialList } from '../admin-components/testimonials/testimonial-list/testimonial-list';
import { OfferUpdate } from '../admin-components/offers/offer-update/offer-update';
import { OfferCreate } from '../admin-components/offers/offer-create/offer-create';
import { OfferList } from '../admin-components/offers/offer-list/offer-list';
import { SocialMediaList } from '../admin-components/social-medias/social-media-list/social-media-list';
import { SocialMediaCreate } from '../admin-components/social-medias/social-media-create/social-media-create';
import { SocialMediaUpdate } from '../admin-components/social-medias/social-media-update/social-media-update';
import { WorkingHourList } from '../admin-components/working-hours/working-hour-list/working-hour-list';
import { WorkingHourCreate } from '../admin-components/working-hours/working-hour-create/working-hour-create';
import { WorkingHourUpdate } from '../admin-components/working-hours/working-hour-update/working-hour-update';
import { AboutList } from '../admin-components/abouts/about-list/about-list';
import { AboutCreate } from '../admin-components/abouts/about-create/about-create';
import { AboutUpdate } from '../admin-components/abouts/about-update/about-update';
import { ContactInfoList } from '../admin-components/contact-infos/contact-info-list/contact-info-list';
import { ContactInfoCreate } from '../admin-components/contact-infos/contact-info-create/contact-info-create';
import { ContactInfoUpdate } from '../admin-components/contact-infos/contact-info-update/contact-info-update';
import { SubscriberList } from '../admin-components/subscribers/subscriber-list/subscriber-list';
import { ReservationList } from '../admin-components/reservations/reservation-list/reservation-list';
import { ReservationUpdate } from '../admin-components/reservations/reservation-update/reservation-update';
import { ContactMessageList } from '../admin-components/contact-messages/contact-message-list/contact-message-list';
import { ContactMessageDetail } from '../admin-components/contact-messages/contact-message-detail/contact-message-detail';
import { About } from '../ui-components/about/about';
import { Services } from '../ui-components/services/services';
import { Reservation } from '../ui-components/reservation/reservation';
import { Testimonial } from '../ui-components/testimonial/testimonial';
import { Contact } from '../ui-components/contact/contact';
import { ChangePassword } from '../admin-components/change-password/change-password';

export const routes: Routes = [
  //UI Routes
  {
    path: '',
    component: UiLayout,
    children: [
    { path: '', component: Home },
    { path: 'about', component: About, data: { pageTitle: 'Hakkımızda' } },
    { path: 'services', component: Services, data: { pageTitle: 'Hizmetler' } },
    { path: 'menu', component: Menu, data: { pageTitle: 'Menü' } },
    { path: 'reservation', component: Reservation, data: { pageTitle: 'Rezervasyon' } },
    { path: 'testimonials', component: Testimonial, data: { pageTitle: 'Yorumlar' } },
    { path: 'contact', component: Contact, data: { pageTitle: 'İletişim' } },

    ],
  },
  { path: 'login', component: Login },
  //Admin Routes

  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
       { path: '', redirectTo: 'categories', pathMatch: 'full' },
      { path: 'categories', component: CategoryList },
      { path: 'categories/create', component: CategoryCreate },
      { path: 'categories/update', component: CategoryUpdate },

      { path: 'products', component: ProductList },
      { path: 'products/create', component: ProductCreate },
      { path: 'products/update', component: ProductUpdate },

      { path: 'banners', component: BannerList },
      { path: 'banners/create', component: BannerCreate },
      { path: 'banners/update', component: BannerUpdate },

      { path: 'services', component: ServiceList },
      { path: 'services/create', component: ServiceCreate },
      { path: 'services/update', component: ServiceUpdate },

      { path: 'testimonials', component: TestimonialList },
      { path: 'testimonials/create', component: TestimonialCreate },
      { path: 'testimonials/update', component: TestimonialUpdate },

      { path: 'offers', component: OfferList },
      { path: 'offers/create', component: OfferCreate },
      { path: 'offers/update', component: OfferUpdate },

      { path: 'social-medias', component: SocialMediaList },
      { path: 'social-medias/create', component: SocialMediaCreate },
      { path: 'social-medias/update', component: SocialMediaUpdate },

      { path: 'working-hours', component: WorkingHourList },
      { path: 'working-hours/create', component: WorkingHourCreate },
      { path: 'working-hours/update', component: WorkingHourUpdate },

      { path: 'abouts', component: AboutList },
      { path: 'abouts/create', component: AboutCreate },
      { path: 'abouts/update', component: AboutUpdate },

      { path: 'contact-infos', component: ContactInfoList },
      { path: 'contact-infos/create', component: ContactInfoCreate },
      { path: 'contact-infos/update', component: ContactInfoUpdate },


      { path: 'subscribers', component: SubscriberList },

      { path: 'reservations', component: ReservationList },
      { path: 'reservations/update', component: ReservationUpdate },

      { path: 'contact-messages', component: ContactMessageList },
      { path: 'contact-messages/detail', component: ContactMessageDetail },

      { path: 'change-password', component: ChangePassword },
    ],
  },
  { path: '**', redirectTo: '' },
];
