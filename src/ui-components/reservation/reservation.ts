import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

declare const $: any;

@Component({
  imports: [FormsModule],
  selector: 'app-reservation',
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class Reservation implements AfterViewInit {
  private el = inject(ElementRef);

  // Şablondaki main.js'te olan date/time picker kurulumu
  ngAfterViewInit(): void {
    $(this.el.nativeElement).find('.date').datetimepicker({ format: 'L' });
    $(this.el.nativeElement).find('.time').datetimepicker({ format: 'LT' });
  }
}
