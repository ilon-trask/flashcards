import { Routes } from '@angular/router';
import { Sets } from './pages/sets/sets';
import { Set } from './pages/set/set';
import { Main } from './pages/main/main';

export const routes: Routes = [
  { path: 'sets', component: Sets },
  { path: 'set/:id', component: Set },
  { path: '', component: Main },
];
