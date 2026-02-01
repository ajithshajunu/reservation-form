import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReservationService } from '../../shared/reservation.service';

@Component({
  selector: 'app-editc',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './editc.html',
  styleUrls: ['./editc.css'],

})
export class EDITC implements OnInit {

  form!: FormGroup;
  index!: number;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private service: ReservationService,
    public router: Router
  ) {}

  ngOnInit(): void {
    // Get the index from route
    this.index = Number(this.route.snapshot.paramMap.get('id'));

    // Get data from service
    const data = this.service.getByIndex(this.index);

    // Create the form
    this.form = this.fb.group({
      name: [data?.name || '', Validators.required],
      from: [data?.from || '', Validators.required],
      to: [data?.to || '', Validators.required],
      date: [data?.date || '', Validators.required],
    });
  }

  update() {
    if (this.form.valid) {
      this.service.update(this.index, this.form.value);
      this.router.navigate(['/cardc']);
    }
  }
}
