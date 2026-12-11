import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon/icon';
import { Avatar } from '../avatar/avatar';

@Component({
  selector: 'app-topbar',
  imports: [Icon, Avatar, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center gap-2">
      <button
        type="button"
        class="rounded-md p-2 text-ink hover:bg-surface lg:hidden"
        (click)="menu.emit()"
        aria-label="Open menu"
      >
        <app-icon name="menu" [size]="22" />
      </button>
      @if (title()) {
        <h1 class="mr-auto truncate text-[15px] font-medium text-ink sm:text-[17px]">
          {{ title() }}
        </h1>
      }

      <div class="ml-auto flex items-center gap-2">
        @if (searchOpen()) {
          <input
            autofocus
            class="field hidden !rounded-full !py-2 sm:block sm:w-56"
            placeholder="Search calls, agents…"
          />
        }
        <button
          type="button"
          class="topbar-btn"
          aria-label="Search"
          (click)="searchOpen.set(!searchOpen())"
        >
          <app-icon name="search" [size]="20" />
        </button>
        <button type="button" class="topbar-btn" aria-label="Notifications">
          <app-icon name="bell" [size]="20" />
        </button>
        <a
          routerLink="/agents/create"
          class="topbar-btn"
          aria-label="Create agent"
          title="Create agent"
          ><app-icon name="plus" [size]="20"
        /></a>

        <button
          type="button"
          class="hidden h-10 items-center gap-2 rounded-full bg-white pr-4 pl-1 text-[13px] font-medium text-brand-600 shadow-[0_1px_4px_rgba(0,0,0,.08)] sm:flex"
        >
          <span
            class="grid size-8 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white"
          >
            <app-icon name="bot" [size]="18" />
          </span>
          Copilot
        </button>

        <div class="relative">
          <button
            type="button"
            (click)="userOpen.set(!userOpen())"
            class="flex h-10 items-center gap-2 rounded-full bg-white pr-1 pl-1 text-[13px] text-ink shadow-[0_1px_4px_rgba(0,0,0,.08)] sm:pr-4"
          >
            <app-avatar [name]="userName()" color="#0ea5e9" [size]="28" />
            <span class="hidden sm:inline">{{ userName() }}</span>
          </button>
          @if (userOpen()) {
            <div
              class="absolute right-0 z-30 mt-2 w-48 rounded-lg border border-line bg-white py-1 text-sm shadow-lg"
            >
              <div class="border-b border-line px-3 py-2 text-xs text-muted">{{ userEmail() }}</div>
              <button
                type="button"
                class="flex w-full items-center gap-2 px-3 py-2 hover:bg-surface"
                (click)="logout.emit()"
              >
                <app-icon name="logout" [size]="16" /> Log out
              </button>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: `
    .topbar-btn {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border-radius: 9999px;
      background: #fff;
      color: #1d1d1f;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    }
    .topbar-btn:hover {
      color: #6d28d9;
    }
  `,
})
export class Topbar {
  private readonly el = inject(ElementRef<HTMLElement>);
  readonly userName = input('');
  readonly title = input('');
  readonly userEmail = input('');
  readonly menu = output<void>();
  readonly logout = output<void>();
  protected readonly userOpen = signal(false);
  protected readonly searchOpen = signal(false);

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    if (!this.el.nativeElement.contains(e.target as Node)) this.userOpen.set(false);
  }
}
