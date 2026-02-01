import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; // ✅ required for *ngFor
import { ReservationService } from '../../shared/reservation.service';

@Component({
  selector: 'app-cardc',
  standalone: true,
  imports: [CommonModule], // ✅ must include CommonModule for *ngFor, *ngIf
  templateUrl: './cardc.html',
   styleUrls: ['./cardc.css'] 
})
export class CARDC {

  reservations: any[] = [];

  constructor(
    private service: ReservationService,
    private router: Router
  ) {
    this.reservations = this.service.getAll();
  }

  delete(i: number) {
    this.service.delete(i);
    // ✅ update the list after deletion
    this.reservations = this.service.getAll();
  }

  edit(i: number) {
    this.router.navigate(['/edit', i]);
  }
}
