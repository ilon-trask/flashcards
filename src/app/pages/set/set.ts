import { Component, effect, inject, signal } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ActivatedRoute, Router } from '@angular/router';
import { DividerModule } from 'primeng/divider';
import { FloatLabel } from 'primeng/floatlabel';

export type Card = {
  term: string;
  definition: string;
  id: string;
};

@Component({
  selector: 'app-set',
  imports: [CardModule, InputTextModule, ButtonModule, DividerModule, FloatLabel],
  templateUrl: './set.html',
  styleUrl: './set.css',
})
export class Set {
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  isEditing = signal(false);
  cards = signal<Card[]>([
    { term: 'Card 1', definition: 'def 1', id: '1' },
    { term: 'Card 1', definition: 'def 2', id: '2' },
    { term: 'Card 1', definition: 'def 3', id: '3' },
  ]);
  set = (() => {
    const sets = [
      { title: 'Set 1', id: '1' },
      { title: 'Set 2', id: '2' },
      { title: 'Set 3', id: '3' },
      { title: 'Set 4', id: '4' },
    ];
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    const set = sets.find((s) => s.id === id);
    if (!set) throw new Error('There is no such set');
    return set;
  })();

  editCards = signal<Card[]>(this.cards());

  editCard(id: string, key: keyof Card, value: string) {
    this.editCards.update((prev) => prev.map((c) => (c.id === id ? { ...c, [key]: value } : c)));
  }

  addCard() {
    this.editCards.update((prev) => [
      ...prev,
      { term: '', definition: '', id: window.crypto.randomUUID() },
    ]);
  }
  save = () => {
    console.log('save');
    this.cards.set(this.editCards());
    this.isEditing.set(false);
  };
  cancel = () => {
    this.isEditing.set(false);
    this.editCards.set(this.cards());
  };
}
