import { inject, Injectable } from '@angular/core';
import { Hero } from '../model/hero-model';
import { catchError, Observable, map, tap, of } from 'rxjs';
import { MessageService } from './message-service';
import { HttpClient, HttpHeaders } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})
export class HeroService {
  
  private readonly messagesService = inject(MessageService);
  private readonly http = inject(HttpClient);
 

  /* Es síncrono cuando los datos se obtienen sobre la marcha, pero si los datos hay que pedirlos a una fuente externa,
  la sincronía no es factible, lo único que haría sería bloquear el navegador mientras espera que se carguen los datos.

  getHeroes(): Hero[]{
    return HEROES
  }
    */

  private heroesUrl = 'http://localhost:3000/heroes';

  // Se crea para comunicarle al backend que la petición que se le va a hacer le va a enviar un JSON
  httpOptions = {
    headers: new HttpHeaders({'Content-Type': 'application/json'})
  };

  private log(message: string){
    this.messagesService.add(`HeroService: ${message}`)
  }

  /*
    Los Handle se utiliza para controlar operaciones que fallaron y permiten a la aplicación continuar,
    enviando un mensaje amigable
      @param operation --> nombre de la operación que fallo
      @param result --> el valor opcional que devuelve el resultado del observable
  */ 
  private handleError<T>(operation = 'operation', result?: T){
    return(error: any): Observable<T> => {
      console.log(error);
      this.log(`${operation} failed: ${error.message}`);
      return of(result as T);
    }
  }

  //Recupera el hero por la id, si no lo encuentra devuelve undefind
  getHeroNo404<Data>(id: number): Observable<Hero>{
    const url = `${this.heroesUrl}/?id=${id}`;
    return this.http.get<Hero[]>(url)
    .pipe(
      map(heroes => heroes[0]),
      tap(h => {
        const outcome = h ? 'fetched' : 'did not find';
        this.log(`${outcome} hero id=${id}`);
      }),
      catchError(this.handleError<Hero>(`getHero id=${id}`)) 
      );
  }

  // OBSERVABLES
  getHeroes(): Observable<Hero[]>{
    return this.http.get<Hero[]>(this.heroesUrl)
    .pipe(
      // catchError -> intercepta el observable y pasa el error a la función de gestión de errores
      // handleError -> informa del error y luego devuelve un resultado para que la aplicación siga funcionando
      tap(_ => this.log('fetched heroes')),
      catchError(this.handleError<Hero[]>('getHeroes', []))
    );
  }
  
  
  //Busca en la lista HEROES un héroe que coincida con la id que se le pasa
  getHero(id: number): Observable<Hero>{
    return this.http.get<Hero>(`${this.heroesUrl}/${id}`)
      .pipe(
        tap(_ => this.log(`fetched hero id=${id}`)),
        catchError(this.handleError<Hero>(`getHero id=${id}`))
      );
  }

  //Actualizamos el hero 
  updateHero(hero: Hero): Observable<any>{
    return this.http.put(`${this.heroesUrl}/${hero.id}`, hero, this.httpOptions)
    .pipe(
      tap(_ => this.log(`updated hero id=${hero.id}`)),
      catchError(this.handleError<any>('updateHero'))
    );
  }

  //Crear un heroe
  addHero(hero:Hero): Observable<Hero>{
    return this.http.post<Hero>(this.heroesUrl,hero, this.httpOptions)
      .pipe(
        tap((newHero: Hero) => this.log(`added hero w/ id=${newHero.id}`)),
        catchError(this.handleError<Hero>('addHero'))
      );    
    }

  deleteHero(id: number): Observable<Hero>{
    return this.http.delete<Hero>(`${this.heroesUrl}/${id}`, this.httpOptions)
    .pipe(
      tap(_ => this.log(`deleted hero id=${id}`)),
      catchError(this.handleError<Hero>('deleteHero'))
    );
  }

  //Método para filtrar heroes
  searchHeroes(term:string):Observable<Hero[]>{
    if(!term.trim()){
      //si no existe el término de búsqueda devuelve un array vacío
      return of ([]);
    }
    return this.http.get<Hero[]>(`${this.heroesUrl}/?name=${term}`)
    .pipe(
      tap(x => x.length ?
        this.log(`found heroes matching "${term}"`) :
        this.log(`no heroes matching "${term}"`)),
        catchError(this.handleError<Hero[]>('searchHeroes', []))
      );
  }
}
