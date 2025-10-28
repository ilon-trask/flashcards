import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterLink, ButtonModule, CardModule],
  template: `
    <div class="h-screen -m-4 p-4 flex flex-col justify-center items-center text-white">
      <div class="hero px-4 py-20">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl font-bold mb-6">Flashcards app</h1>
          <p class="text-xl mb-8 text-gray-300">Angualr flashcards app project</p>
          <p-button
            routerLink="/sets"
            severity="primary"
            label="Start"
            size="large"
          ></p-button>
        </div>
      </div>
    </div>
  `,
})
export class Main {}
