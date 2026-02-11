import { Component, inject } from '@angular/core';
import { MessageService } from '../../services/message-service';

@Component({
  selector: 'app-messages-component',
  imports: [],
  templateUrl: './messages-component.html',
  styleUrl: './messages-component.scss',
})
export class MessagesComponent {

  public readonly messageService = inject(MessageService);

}
