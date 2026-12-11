import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon } from '../icon/icon';
import { Logo } from '../logo/logo';

export interface NavItem {
  label: string;
  icon: string;
  link: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, Icon, Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-30 bg-black/30 lg:hidden" (click)="close.emit()"></div>
    }
    <aside
      class="fixed inset-y-0 left-0 z-40 flex flex-col border-r border-line bg-white py-3 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0"
      [class]="
        open() ? 'w-56 translate-x-0 px-3' : 'w-56 -translate-x-full px-3 lg:w-[42px] lg:px-0'
      "
    >
      <div class="flex items-center justify-between lg:justify-center">
        <app-logo [size]="26" />
        <button
          type="button"
          class="p-1 text-muted lg:hidden"
          (click)="close.emit()"
          aria-label="Close menu"
        >
          <app-icon name="x" [size]="20" />
        </button>
      </div>

      <nav class="mt-6 flex flex-col gap-2 lg:items-center" aria-label="Main">
        @for (item of items; track item.link) {
          <a
            [routerLink]="item.link"
            routerLinkActive="!bg-brand-100 !text-brand-700"
            [attr.title]="item.label"
            (click)="close.emit()"
            class="flex items-center gap-3 rounded-md p-1.5 text-[#3f3f46] hover:bg-surface"
          >
            <app-icon [name]="item.icon" [size]="20" />
            <span class="text-sm lg:hidden">{{ item.label }}</span>
          </a>
        }
      </nav>

      <div class="mt-auto flex flex-col gap-2 lg:items-center">
        <button
          type="button"
          title="Help"
          class="flex items-center gap-3 rounded-md p-1.5 text-[#3f3f46] hover:bg-surface"
        >
          <app-icon name="help" [size]="20" /><span class="text-sm lg:hidden">Help</span>
        </button>
        <button
          type="button"
          title="Settings"
          class="flex items-center gap-3 rounded-md p-1.5 text-[#3f3f46] hover:bg-surface"
        >
          <app-icon name="settings" [size]="20" /><span class="text-sm lg:hidden">Settings</span>
        </button>
      </div>
    </aside>
  `,
})
export class Sidebar {
  readonly open = input(false);
  readonly close = output<void>();
  protected readonly items: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', link: '/dashboard' },
    { label: 'AI Agents', icon: 'bot', link: '/agents' },
  ];
}
