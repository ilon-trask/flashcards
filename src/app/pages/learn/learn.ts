import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Card, CARD_LABEL } from '../set/set';
import { SETS_LABEL } from '../sets/sets';
import { SetType } from '../../components/set-dialog/set-dialog';

@Component({
  selector: 'app-learn',
  imports: [CardModule, ButtonModule],
  templateUrl: './learn.html',
  styleUrl: './learn.css',
})
export class Learn {
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  setId = (() => {
    const id = this.activatedRoute.snapshot.paramMap.get('id');
    if (!id) throw new Error('There is no such set');
    return id;
  })();
  set = (() => {
    const sets = JSON.parse(localStorage.getItem(SETS_LABEL) || '[]') as SetType[];
    const set = sets.find((s) => s.id === this.setId);
    if (!set) throw new Error('There is no such set');
    return set;
  })();

  index = signal(0);
  cards = signal<Card[]>(
    JSON.parse(localStorage.getItem(CARD_LABEL) || '[]').filter(
      (el: Card) => el.setId === this.setId
    )
  );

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
