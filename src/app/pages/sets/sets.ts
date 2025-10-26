import { Component, inject } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { Menu } from 'primeng/menu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-sets',
  imports: [CardModule, ButtonModule, Menu],
  templateUrl: './sets.html',
  styleUrl: './sets.css',
})
export class Sets {
  router = inject(Router);
  items: MenuItem[] = [
    {
      label: 'Options',
      items: [
        {
          label: 'Refresh',
          icon: 'pi pi-refresh',
        },
        {
          label: 'Export',
          icon: 'pi pi-upload',
        },
      ],
    },
  ];
  sets = [
    { title: 'Set 1', id: 1 },
    { title: 'Set 2', id: 2 },
    { title: 'Set 3', id: 3 },
    { title: 'Set 4', id: 4 },
  ];
  navigateToSet(id: number) {
    console.log(id);
    this.router.navigate(['set', id]);
  }
}
