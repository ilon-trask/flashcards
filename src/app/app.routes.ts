import { Routes } from '@angular/router';
import { Sets } from './pages/sets/sets';
import { Set } from './pages/set/set';
import { Main } from './pages/main/main';
import { Learn } from './pages/learn/learn';

export const routes: Routes = [
  { path: 'sets', component: Sets },
  { path: 'set/:id', component: Set },
  { path: 'set/:id/learn', component: Learn },
  { path: '', component: Main },
];
