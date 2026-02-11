import { Routes } from '@angular/router';
import { HeroesComponent } from './component/heroes-component/heroes-component';
import { DashboardComponenet } from './component/dashboard-componenet/dashboard-componenet';
import { HeroDetailComponent } from './component/hero-detail-component/hero-detail-component';

export const routes: Routes = [
    {path: '', redirectTo: '/dashboard', pathMatch: 'full'},
    {path: 'heroes', component: HeroesComponent},
    {path: 'dashboard',component: DashboardComponenet},
    {path: 'detail/:id', component: HeroDetailComponent}

];
