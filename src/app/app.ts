import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  // templateUrl: './app.html',
  template: ` <router-outlet /> `,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('flash-card');
}
