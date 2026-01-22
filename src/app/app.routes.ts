import { Routes } from '@angular/router';
import { CarroslistComponent } from './components/carroslist/carroslist';
import { DashboardComponent } from './components/dashboard/dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'carros', component: CarroslistComponent },
];
