import { Component, computed, inject, Signal, signal, ViewChild } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { Menu } from 'primeng/menu';
import { MenuItem, MenuItemCommandEvent } from 'primeng/api';
import { SetDialog } from '../../components/set-dialog/set-dialog';
import { SetType } from '../../components/set-dialog/set-dialog';
import { CommonModule } from '@angular/common';
import { SetsMenu } from '../../sets-menu/sets-menu';

export const SETS_LABEL = 'sets';

const MOCK_SETS = [
  { title: 'Set 1', id: '1' },
  { title: 'Set 2', id: '2' },
  { title: 'Set 3', id: '3' },
  { title: 'Set 4', id: '4' },
];

@Component({
  selector: 'app-sets',
  imports: [CardModule, ButtonModule, SetDialog, CommonModule, SetsMenu],
  templateUrl: './sets.html',
  styleUrl: './sets.css',
})
export class Sets {
  constructor() {
    const sets = JSON.parse(localStorage.getItem(SETS_LABEL) || '[]');
    if (sets.length != 0) return;

    localStorage.setItem(SETS_LABEL, JSON.stringify(MOCK_SETS));
    this.sets.set(MOCK_SETS);
  }
  sets = signal<SetType[]>(JSON.parse(localStorage.getItem(SETS_LABEL) || '[]'));

  @ViewChild('menu') menu!: Menu;
  makeVisible() {
    this.visible.set(true);
  }

  visible = signal(false);
  data: SetType = { id: window.crypto.randomUUID(), title: '' };
  isEditing = signal(false);

  onSave = (data: SetType) => {
    console.log('save', data);
    if (this.isEditing()) {
      this.sets.update((prev) => [...prev.filter((s) => s.id !== data.id), data]);
      localStorage.setItem(SETS_LABEL, JSON.stringify(this.sets()));
    } else {
      this.sets.update((prev) => [...prev, data]);
      localStorage.setItem(SETS_LABEL, JSON.stringify(this.sets()));
    }
    this.data = { id: window.crypto.randomUUID(), title: '' };
  };

  router = inject(Router);

  items: Signal<MenuItem[][]> = computed(() =>
    this.sets().map((el) => [
      {
        label: 'Edit',
        icon: 'pi pi-pencil',
        command: (e: MenuItemCommandEvent) => {
          e.originalEvent?.stopPropagation();
          console.log('test', el.id);
          this.isEditing.set(true);
          this.visible.set(true);
          this.data = this.sets().find((s) => s.id === el.id)!;
        },
      },
      {
        label: 'Delete',
        styleClass: '**:text-red-500!',
        icon: 'pi pi-trash',
        command: (e: MenuItemCommandEvent) => {
          e.originalEvent?.stopPropagation();
          this.sets.update((prev) => prev.filter((s) => s.id !== el.id));
          localStorage.setItem(SETS_LABEL, JSON.stringify(this.sets()));
        },
      },
    ])
  );

  navigateToSet(id: string) {
    console.log(id);
    this.router.navigate(['set', id]);
  }

  toggleMenu(e: MouseEvent) {
    e.stopPropagation();
    this.menu.toggle(e);
  }
}
