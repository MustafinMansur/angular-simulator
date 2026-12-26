import { Component, OnDestroy, inject } from '@angular/core';
import { DatePipe, DecimalPipe, NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Color } from '../enums/Color';
import { IAdvantage } from '../interfaces/i-advantage';
import { IDestination } from '../interfaces/i-destination';
import { IBlogPost } from '../interfaces/i-blog-post';
import { Collection } from './collection';
import { MessageService } from './services/message.service';
import { LocalStorageService } from './services/local-storage.service';
import { MessageType } from '../enums/MessageType';
import './training';

@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe, DecimalPipe, NgTemplateOutlet, TitleCasePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
  protected readonly messageService = inject(MessageService);
  private readonly localStorageService = inject(LocalStorageService);

  protected readonly MessageType = MessageType;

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

  readonly destinations: IDestination[] = [
    {
      id: 1,
      title: 'Озеро возле гор',
      description: 'романтическое приключение',
      image: 'images/mountain-lake.jpg',
      imageAlt: 'Лодки на бирюзовом озере среди гор',
      rating: 4.9,
      price: 480,
    },
    {
      id: 2,
      title: 'Ночь в горах',
      description: 'в компании друзей',
      image: 'images/mountain-night.jpg',
      imageAlt: 'Звёздное небо над горными вершинами',
      rating: 4.5,
      price: 500,
    },
    {
      id: 3,
      title: 'Растяжка в горах',
      description: 'для тех, кто заботится о себе',
      image: 'images/mountain-stretching.jpg',
      imageAlt: 'Высокая скала среди деревьев',
      rating: 5.0,
      price: 230,
    },
  ];

  readonly blogPosts: IBlogPost[] = [
    {
      id: 1,
      title: 'Красивая Италия, какая она в реальности?',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      image: 'images/blog-italy.jpg',
      imageAlt: 'Разноцветные дома на скалах у моря',
      date: '01/04/2023',
    },
    {
      id: 2,
      title: 'Долой сомнения! Весь мир открыт для вас!',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации … независимые способы реализации соответствующих…',
      image: 'images/blog-plane.jpg',
      imageAlt: 'Крыло самолёта над облаками на закате',
      date: '01/04/2023',
    },
    {
      id: 3,
      title: 'Как подготовиться к путешествию в одиночку?',
      description: 'Для современного мира базовый вектор развития предполагает.',
      image: 'images/blog-street.jpg',
      imageAlt: 'Узкая улица старого города с брусчаткой',
      date: '01/04/2023',
    },
    {
      id: 4,
      title: 'Индия ... летим?',
      description: 'Для современного мира базовый.',
      image: 'images/blog-india.jpg',
      imageAlt: 'Тадж-Махал и его отражение в воде',
      date: '01/04/2023',
    },
  ];

  location!: string;
  tourDate!: string;
  participants!: string;

  liveInputValue!: string;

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
