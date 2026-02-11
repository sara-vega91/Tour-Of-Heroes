import { Component, inject, OnInit } from '@angular/core';
import { debounceTime, distinctUntilChanged, Observable, Subject, switchMap } from 'rxjs';
import { Hero } from '../../model/hero-model';
import { HeroService } from '../../services/hero-service';
import { RouterLink } from "@angular/router";
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-hero-search-component',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './hero-search-component.html',
  styleUrl: './hero-search-component.scss',
})
export class HeroSearchComponent implements OnInit {
  
  heroes$!: Observable<Hero[]>;
  private searchTerms = new Subject<string>();

  private readonly heroService = inject(HeroService);

  //Agregamos un término de búsqueda al observable
  search(term: string): void{
    this.searchTerms.next(term); //Introduce el término de búsqueda dentro del observable(next)
  }

  ngOnInit(): void {
    this.heroes$ = this.searchTerms.pipe(
      // espera 300ms despues de escribir cada término antes de hacer nada, para evitar hacer peticiones de más
      debounceTime(300),
      //ignora el nuevo término si es igual al anterior
      distinctUntilChanged(),
      //cambia al nuevo observable de búsqueda cada vez que el término cambio
      switchMap((term: string) => this.heroService.searchHeroes(term))
    );
  }

/*
    CUANDO USAR ASYNC PIPE -->
      - Streams de eventos
      - Inputs dinámicos
      - Búsquedas en tiempo real
      - Autocompletado
      - WebSockets
      (Espera, filtra, cancela búsquedas anteriores, emite solo lo válido)
     */

}
