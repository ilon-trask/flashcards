import { Component, inject, signal } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-set',
  imports: [CardModule, InputTextModule, ButtonModule, DividerModule],
  templateUrl: './set.html',
  styleUrl: './set.css',
})
export class Set {
  router = inject(Router);
  isEditing = signal(false);
  cards = [
    { term: 'Card 1', definition: 'def 1', id: 1 },
    { term: 'Card 1', definition: 'def 2', id: 2 },
    { term: 'Card 1', definition: 'def 3', id: 3 },
  ];
}
