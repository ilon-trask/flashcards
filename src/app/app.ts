import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
  <div class="max-w-7xl mx-auto p-4">
    <router-outlet />
  </div> 
  `,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('flash-card');
}
