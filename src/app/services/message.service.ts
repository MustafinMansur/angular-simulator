import { Injectable } from '@angular/core';
import { IMessage } from '../../interfaces/i-message';
import { MessageType } from '../../enums/MessageType';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private messages: IMessage[] = [];
  private nextId: number = 1;

  addMessage(type: MessageType, text: string): void {
    const message: IMessage = {
      id: this.nextId++,
      type: type,
      text: text,
    };

    this.messages.unshift(message);

    setTimeout(() => {
      this.closeMessage(message.id);
}, 5000);
  }

  closeMessage(id: number): void {
    this.messages = this.messages.filter((message) => message.id !== id);
  }

  getMessages(): IMessage[] {
    return this.messages;
  }
}
