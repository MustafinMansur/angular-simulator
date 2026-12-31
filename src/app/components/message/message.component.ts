import { NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';

import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-message',
  imports: [NgTemplateOutlet, TitleCasePipe],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  protected readonly messageService = inject(MessageService);
}
