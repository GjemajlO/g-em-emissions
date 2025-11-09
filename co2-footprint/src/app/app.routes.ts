import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Co2List } from './components/co2-list/co2-list';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'co2-list', component: Co2List },
];
