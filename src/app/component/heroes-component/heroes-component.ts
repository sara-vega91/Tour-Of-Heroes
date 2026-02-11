import { Component, inject, OnInit } from '@angular/core';
import { Hero } from '../../model/hero-model';
import { UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HEROES } from '../../mock-heroes';
import { HeroDetailComponent } from "../hero-detail-component/hero-detail-component";
import { HeroService } from '../../services/hero-service';
import { MessageService } from '../../services/message-service';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-heroes-component',
  imports: [UpperCasePipe, FormsModule, RouterLink],
  templateUrl: './heroes-component.html',
  styleUrl: './heroes-component.scss',
})
export class HeroesComponent implements OnInit{
  
  private readonly heroService = inject(HeroService);
  
  selectedHero?: Hero;
  hero: Hero = {
    id: 1,
    name: 'Tormenta'
  };

  heroes: Hero[] = [];

  //-------------------

  // El ciclo onInit llama al método cuando se inicia el componente
  ngOnInit(): void { 
    this.getHeroes();
  }

  //Método que selecciona al heroe de la lista
  /*
    onSelect(hero: Hero): void {
    this.selectedHero = hero;
    this.messageService.add(`HeroesComponent: Selected hero id=${hero.id}`);
  }
    */


  // Utiliza el servicio de heroService.getHeroes que obtiene todos los heroes que están mockeados
  getHeroes(): void{
    this.heroService.getHeroes()
    .subscribe(heroes => this.heroes = heroes);
    console.log('Todos los héroes', this.heroes)
  }

  add(name:string): void{
    name= name.trim();
    if(!name){return;}
    this.heroService.addHero({name }as Hero)
    .subscribe(hero => {
      this.heroes.push(hero);
    });
  }

  delete(hero: Hero): void{
    this.heroes = this.heroes.filter(h => h !== hero);
    this.heroService.deleteHero(hero.id).subscribe();
  }

  
}
