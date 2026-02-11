import { Component, inject, OnInit } from '@angular/core';
import { HeroService } from '../../services/hero-service';
import { Hero } from '../../model/hero-model';
import { RouterLink } from "@angular/router";
import { HeroSearchComponent } from "../hero-search-component/hero-search-component";

@Component({
  selector: 'app-dashboard-componenet',
  imports: [RouterLink, HeroSearchComponent],
  templateUrl: './dashboard-componenet.html',
  styleUrl: './dashboard-componenet.scss',
})
export class DashboardComponenet implements OnInit {

  private readonly heroService = inject(HeroService);
 
   heroes: Hero[] = [];

   ngOnInit(): void { 
    this.getHeroes();
  }

   getHeroes(): void{
    this.heroService.getHeroes()
    .subscribe(heroes => this.heroes = heroes.slice(1,5));
   }
}
