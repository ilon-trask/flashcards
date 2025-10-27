import { Component, Input, input, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Menu } from 'primeng/menu';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'sets-menu',
  imports: [CardModule, ButtonModule, Menu, CommonModule],
  templateUrl: './sets-menu.html',
  styleUrl: './sets-menu.css',
})
export class SetsMenu {
  @ViewChild('menu') menu!: Menu;
  toggleMenu(e: MouseEvent) {
    e.stopPropagation();
    this.menu.toggle(e);
  }
  @Input() items: MenuItem[] = [];
}
