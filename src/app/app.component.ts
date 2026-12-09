import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './collection';
import './training';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName: string = 'РумТибет';

  constructor() {
    console.log(this.isPrimaryColor(Color.RED));
    console.log(this.isPrimaryColor(Color.YELLOW));
    this.saveLastVisitDate();
    this.saveVisitCount();
    this.testCollections();
  }

  isPrimaryColor(color: Color): boolean {
    return [Color.RED, Color.GREEN, Color.BLUE].includes(color);
  }

  saveLastVisitDate(): void {
    localStorage.setItem('lastVisitDate', new Date().toISOString());
  }

  saveVisitCount(): void {
    const savedCount = localStorage.getItem('visitCount');
    const newCount = Number(savedCount) + 1;
    localStorage.setItem('visitCount', String(newCount));
  }
  testCollections(): void {
    const cities = new Collection<string>(['Алтай', 'Тибет', 'Эльбрус']);
    cities.replaceItem(0, 'Кавказ');
    console.log(cities.getAll());

    const prices = new Collection<number>([15000, 30000, 45000]);
    prices.removeItem(1);
    console.log(prices.getAll());
    console.log(prices.getItem(5));
  }
}