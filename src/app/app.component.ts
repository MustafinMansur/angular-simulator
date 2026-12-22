import { Component, OnDestroy } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Color } from '../enums/Color';
import { IAdvantage } from '../interfaces/i-advantage';
import { Collection } from './collection';
import './training';

@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
  readonly companyName: string = 'РумТибет';

  readonly advantages: IAdvantage[] = [
    {
      id: 1,
      title: 'Опытный гид',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: 'images/guide-icon.svg',
      theme: 'green',
    },
    {
      id: 2,
      title: 'Безопасный поход',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: 'images/safety-icon.svg',
      theme: 'blue',
    },
    {
      id: 3,
      title: 'Лояльные цены',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: 'images/price-icon.svg',
      theme: 'yellow',
    },
  ];

  location: string = '';
  tourDate: string = '';
  participants: string = '';

  liveInputValue: string = '';

  currentDate: Date = new Date();

  clickCount: number = 0;

  isClockVisible: boolean = true;

  isLoading: boolean = true;

  private clockTimerId?: ReturnType<typeof setInterval>;

  constructor() {
    console.log(this.isPrimaryColor(Color.RED));
    console.log(this.isPrimaryColor(Color.YELLOW));
    this.saveLastVisitDate();
    this.saveVisitCount();
    this.testCollections();
    this.startClock();
    this.startLoading();
  }

  ngOnDestroy(): void {
    clearInterval(this.clockTimerId);
  }

  increaseCount(): void {
    this.clickCount++;
  }

  decreaseCount(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  toggleHeaderView(): void {
    this.isClockVisible = !this.isClockVisible;
  }

  private isPrimaryColor(color: Color): boolean {
    return [Color.RED, Color.GREEN, Color.BLUE].includes(color);
  }

  private saveLastVisitDate(): void {
    localStorage.setItem('lastVisitDate', new Date().toISOString());
  }

  private saveVisitCount(): void {
    const savedCount = localStorage.getItem('visitCount');
    const newCount = Number(savedCount) + 1;
    localStorage.setItem('visitCount', String(newCount));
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

  private startClock(): void {
    this.clockTimerId = setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  private startLoading(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }
}