import { inject, Injectable } from '@angular/core';
import { HeroService } from './hero-service';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  


  messages: string[] = [];
  
  //Crea un mensaje y lo añade
  add(message: string){
    this.messages.push(message);
  }

  //Borra el mensaje, volviendo a dejar el array vacío
  clear(){
    this.messages = [];
  }
}
