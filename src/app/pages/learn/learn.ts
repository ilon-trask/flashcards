import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Card } from '../set/set';

@Component({
  selector: 'app-learn',
  imports: [CardModule, ButtonModule],
  templateUrl: './learn.html',
  styleUrl: './learn.css',
})
export class Learn {
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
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

  index = signal(0);
  cards = signal<Card[]>([
    { term: 'Card 1', definition: 'def 1', id: '1' },
    { term: 'Card 2', definition: 'def 2', id: '2' },
    { term: 'Card 3', definition: 'def 3', id: '3' },
  ]);

  useCards = signal(this.cards());
  count = signal({ know: 0, doNotKnow: 0 });
  isFlipped = false;
  toggleFlip() {
    this.isFlipped = !this.isFlipped;
  }

  doNotKnow() {
    this.index.update((i) => ++i);
    this.count.update((c) => ({ ...c, doNotKnow: c.doNotKnow + 1 }));
  }
  know() {
    this.useCards.update((cards) => [...cards.slice(1)]);
    this.count.update((c) => ({ ...c, know: c.know + 1 }));
  }
  continueLearnign() {
    this.index.set(0);
    this.count.set({ know: 0, doNotKnow: 0 });
  }
}
