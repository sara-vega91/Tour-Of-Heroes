import { Component, inject, Input, OnInit } from '@angular/core';
import { Hero } from '../../model/hero-model';
import { UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { HeroService } from '../../services/hero-service';

@Component({
  selector: 'app-hero-detail-component',
  imports: [UpperCasePipe, FormsModule],
  templateUrl: './hero-detail-component.html',
  styleUrl: './hero-detail-component.scss',
})
export class HeroDetailComponent  implements OnInit{
  
  hero: Hero | undefined;

  private activatedRoute = inject(ActivatedRoute); //Proporciona información sobre la ruta activa actual y sus parámetros( como la ID)
  private location = inject(Location); //Interactúa con el navegador, permite volver a la vista anterior.
  private heroService = inject(HeroService);
  

  ngOnInit(): void {
    this.getHero();
  }

  // Método para obtener al hero mediante su id
  // SNAPSHOT --  imagen estática de la información de la ruta poco después de que se creó el componente
  // PARAMAP -- diccionario de valores de parámetros de ruta extraídos de la URL. La 'id' clave devuelve el valor id del héroe a recuperar
  // NUMBER -- los parámetros siempre son string. NUMBER función convierte la cadena en un número
  getHero(): void{
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.heroService.getHero(id)
      .subscribe(hero => this.hero = hero);
  }

  // Método que devuelve a la vista anterior
  goBack(){
    this.location.back();
  }

  save(): void{
    if(this.hero)
      this.heroService.updateHero(this.hero)
      .subscribe(() => this.goBack());
  }
}
