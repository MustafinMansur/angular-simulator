import { Injectable } from '@angular/core';
import { IMessage } from '../../interfaces/i-message';
import { MessageType } from '../../enums/MessageType';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private messages: IMessage[] = [];
  private nextId: number = 1;

  private addMessage(type: MessageType, text: string): void {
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

  showWarn(text: string): void {
    this.addMessage(MessageType.Warn, text);
  }

  showError(text: string): void {
    this.addMessage(MessageType.Error, text);
  }

  showSuccess(text: string): void {
    this.addMessage(MessageType.Success, text);
  }

  showInfo(text: string): void {
    this.addMessage(MessageType.Info, text);
  }

  closeMessage(id: number): void {
    this.messages = this.messages.filter((message) => message.id !== id);
  }

  getMessages(): IMessage[] {
    return this.messages;
  }
}
