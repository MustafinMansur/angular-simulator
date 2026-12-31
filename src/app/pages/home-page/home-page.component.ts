import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IAdvantage } from '../../../interfaces/i-advantage';
import { IBlogPost } from '../../../interfaces/i-blog-post';
import { IDestination } from '../../../interfaces/i-destination';
import { IPhoto } from '../../../interfaces/i-photo';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  protected readonly messageService = inject(MessageService);

  protected readonly advantages: IAdvantage[] = [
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

  protected readonly destinations: IDestination[] = [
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

  protected readonly blogPosts: IBlogPost[] = [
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

  protected readonly photos: IPhoto[] = [
    {
      id: 1,
      image: 'images/hot-air-balloons.jpg',
      imageAlt: 'Туристы смотрят на воздушные шары',
      isWide: true,
    },
    {
      id: 2,
      image: 'images/travel-map.jpg',
      imageAlt: 'Карта, блокнот и фотоаппарат',
      isWide: false,
    },
    {
      id: 3,
      image: 'images/dubai-coast.jpg',
      imageAlt: 'Отель в форме паруса на побережье',
      isWide: false,
    },
    { id: 4, image: 'images/beach-boats.jpg', imageAlt: 'Лодки у песчаного пляжа', isWide: false },
    {
      id: 5,
      image: 'images/river-canyon.jpg',
      imageAlt: 'Турист над каньоном с рекой',
      isWide: true,
    },
    {
      id: 6,
      image: 'images/travel-journal.jpg',
      imageAlt: 'Дневник, камера и старая карта',
      isWide: false,
    },
  ];

  protected location: string = '';
  protected tourDate: string = '';
  protected participants: string = '';
  protected liveInputValue: string = '';
}
