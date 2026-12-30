import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { About as AboutModel } from '../../models/about';
import { AboutService } from '../../services/about-service';

@Component({
  imports: [RouterLink],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About implements OnInit {
  private aboutService = inject(AboutService);

  abouts = signal<AboutModel[]>([]);

  ngOnInit(): void {
    this.aboutService.getAll().subscribe((response) => this.abouts.set(response));
  }
}
