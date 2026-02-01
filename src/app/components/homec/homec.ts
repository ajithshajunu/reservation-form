import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ReservationService } from '../../shared/reservation.service';

@Component({
  selector: 'app-homec',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './homec.html',
  styleUrls: ['./homec.css'], // ✅ must be styleUrls (plural)
})
export class HOMEC implements OnInit {

  railwayForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private reservationService: ReservationService, // ✅ inject the service
    private router: Router // ✅ inject the router
  ) {}

  ngOnInit(): void {
    this.railwayForm = this.fb.group({
      name: ['', Validators.required],
      from: ['', Validators.required],
      to: ['', Validators.required],
      date: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.railwayForm.valid) {
      // Save data to service
      this.reservationService.add(this.railwayForm.value);

      // Navigate to Card view (or Table view if you want)
      this.router.navigate(['/cardc']);

      // Reset form after submission
      this.railwayForm.reset();
    }
  }
}
