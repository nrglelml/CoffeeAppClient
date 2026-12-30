import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../../ui-components/footer/footer';
import { Navbar } from '../../ui-components/navbar/navbar';
import { PageHeader } from '../../ui-components/page-header/page-header';

@Component({
  imports: [RouterOutlet, Navbar, PageHeader, Footer],
  selector: 'app-ui-layout',
  styleUrl: './ui-layout.css',
  templateUrl: './ui-layout.html',
  host: { '(window:scroll)': 'onScroll()' },
})
export class UiLayout {
  pageTitle = signal(''); // route'taki data.pageTitle, ana sayfada boş
  showBackToTop = signal(false);

  setPageTitle(outlet: RouterOutlet): void {
    this.pageTitle.set(outlet.activatedRouteData['pageTitle'] ?? '');
  }

  onScroll(): void {
    this.showBackToTop.set(window.scrollY > 100);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
