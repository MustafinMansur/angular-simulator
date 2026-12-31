import { DatePipe } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { INavItem } from '../../../interfaces/i-nav-item';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [DatePipe, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnDestroy {
  protected readonly companyName: string = 'РумТибет';
  protected readonly navItems: INavItem[] = [
    { label: 'Главная', path: '/' },
    { label: 'Пользователи', path: '/users' },
  ];
  protected currentDate: Date = new Date();
  protected clickCount: number = 0;
  protected isClockVisible: boolean = true;

  private clockTimerId?: ReturnType<typeof setInterval>;

  constructor() {
    this.startClock();
  }

  ngOnDestroy(): void {
    clearInterval(this.clockTimerId);
  }

  protected increaseCount(): void {
    this.clickCount++;
  }

  protected decreaseCount(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  protected toggleHeaderView(): void {
    this.isClockVisible = !this.isClockVisible;
  }

  private startClock(): void {
    this.clockTimerId = setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }
}
