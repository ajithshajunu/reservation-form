import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private reservations: any[] = [
    { name: 'Alice', from: 'Delhi', to: 'Mumbai', date: '2026-02-01' },
    { name: 'Bob', from: 'Chennai', to: 'Bangalore', date: '2026-02-02' },
    { name: 'Charlie', from: 'Hyderabad', to: 'Pune', date: '2026-02-03' },
    { name: 'David', from: 'Kolkata', to: 'Goa', date: '2026-02-04' },
    { name: 'Eve', from: 'Jaipur', to: 'Lucknow', date: '2026-02-05' },
    { name: 'Frank', from: 'Ahmedabad', to: 'Surat', date: '2026-02-06' },
  ];

  getAll() {
    return this.reservations;
  }

  add(data: any) {
    this.reservations.push(data);
  }

  delete(index: number) {
    this.reservations.splice(index, 1);
  }

  getByIndex(index: number) {
    return this.reservations[index];
  }

  update(index: number, data: any) {
    this.reservations[index] = data;
  }
}
