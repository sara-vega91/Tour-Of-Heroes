import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { MessagesComponent } from "./component/messages-component/messages-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,  MessagesComponent, RouterLinkWithHref],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = 'tourOfHeroes';
}
