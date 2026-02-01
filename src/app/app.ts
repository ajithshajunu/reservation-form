import { Component, signal } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { HEADER } from './shared/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,HEADER,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('RESERVATIONFORM');
}
