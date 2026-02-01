import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReservationService } from '../../shared/reservation.service';

@Component({
  selector: 'app-card-table',
  standalone: true,
  imports: [CommonModule],
   templateUrl: './tablec.html',   // <-- change this
  styleUrls: ['./tablec.css'], 
})
export class TABLEC {
  reservations: any[] = [];

  constructor(
    private service: ReservationService,
    private router: Router
  ) {
    this.reservations = this.service.getAll();
  }

  delete(i: number) {
    this.service.delete(i);
    this.reservations = this.service.getAll();
  }

  edit(i: number) {
    this.router.navigate(['/edit', i]);
  }
}
