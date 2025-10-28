import { Component, inject, signal } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ActivatedRoute, Router } from '@angular/router';
import { DividerModule } from 'primeng/divider';
import { FloatLabel } from 'primeng/floatlabel';
import { SETS_LABEL } from '../sets/sets';
import { SetType } from '../../components/set-dialog/set-dialog';

export type Card = {
  term: string;
  definition: string;
  id: string;
  setId: string;
};

export const CARD_LABEL = 'cards';

export const MOCK_CARDS = [
  { term: 'Card 1', definition: 'def 1', id: '1', setId: '1' },
  { term: 'Card 2', definition: 'def 2', id: '2', setId: '1' },
  { term: 'Card 3', definition: 'def 3', id: '3', setId: '1' },
  { term: 'Card 1', definition: 'def 1', id: '1', setId: '2' },
  { term: 'Card 2', definition: 'def 2', id: '2', setId: '2' },
  { term: 'Card 3', definition: 'def 3', id: '3', setId: '2' },
  { term: 'Card 1', definition: 'def 1', id: '1', setId: '3' },
  { term: 'Card 2', definition: 'def 2', id: '2', setId: '3' },
  { term: 'Card 3', definition: 'def 3', id: '3', setId: '3' },
];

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
  setId = (() => {
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    if (!id) throw new Error('There is no such set');
    return id;
  })();

  constructor() {
    const cards = JSON.parse(localStorage.getItem(CARD_LABEL) || '[]');
    if (cards.length != 0) return;
    localStorage.setItem(CARD_LABEL, JSON.stringify(MOCK_CARDS));
    this.cards.set(MOCK_CARDS.filter((el) => el.setId === this.setId));
    this.editCards.set(MOCK_CARDS.filter((el) => el.setId === this.setId));
  }

  cards = signal<Card[]>(
    JSON.parse(localStorage.getItem(CARD_LABEL) || '[]').filter(
      (el: Card) => el.setId === this.setId
    )
  );
  set = (() => {
    const sets = JSON.parse(localStorage.getItem(SETS_LABEL) || '[]') as SetType[];
    const set = sets.find((s) => s.id === this.setId);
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
      { term: '', definition: '', id: window.crypto.randomUUID(), setId: this.setId },
    ]);
  }
  save = () => {
    console.log('save');
    const cards = JSON.parse(localStorage.getItem(CARD_LABEL) || '[]');
    const filteredCards = cards.filter((el: Card) => el.setId !== this.setId);
    console.log('filter', filteredCards);
    console.log('edit', this.editCards());
    this.cards.set(this.editCards());
    this.isEditing.set(false);
    localStorage.setItem(CARD_LABEL, JSON.stringify([...filteredCards, ...this.editCards()]));
  };
  cancel = () => {
    this.isEditing.set(false);
    this.editCards.set(this.cards());
  };
}
