import { NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Color } from '../enums/Color';
import { Collection } from './collection';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { MessageComponent } from './components/message/message.component';
import { LocalStorageService } from './services/local-storage.service';
import './training';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooterComponent, HeaderComponent, MessageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly localStorageService = inject(LocalStorageService);
  isLoading: boolean = true;

  constructor() {
    console.log(this.isPrimaryColor(Color.RED));
    console.log(this.isPrimaryColor(Color.YELLOW));
    this.saveLastVisitDate();
    this.saveVisitCount();
    this.testCollections();
    this.startLoading();
  }

  private isPrimaryColor(color: Color): boolean {
    return [Color.RED, Color.GREEN, Color.BLUE].includes(color);
  }

  private saveLastVisitDate(): void {
    this.localStorageService.setItem('lastVisitDate', new Date().toISOString());
  }

  private saveVisitCount(): void {
    const savedCount = this.localStorageService.getItem<number>('visitCount') ?? 0;
    this.localStorageService.setItem('visitCount', savedCount + 1);
  }

  private testCollections(): void {
    const cities = new Collection<string>(['Алтай', 'Тибет', 'Эльбрус']);
    cities.replaceItem(0, 'Кавказ');
    console.log(cities.getAll());

    const prices = new Collection<number>([15000, 30000, 45000]);
    prices.removeItem(1);
    console.log(prices.getAll());
    console.log(prices.getItem(5));
  }

  private startLoading(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }
}