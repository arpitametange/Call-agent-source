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
import { Icon } from '../icon/icon';

export interface MenuAction {
  id: string;
  label: string;
  danger?: boolean;
}

@Component({
  selector: 'app-kebab-menu',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative inline-block' },
  template: `
    <button
      type="button"
      class="grid size-7 place-items-center rounded-full border border-line bg-white hover:border-brand-400"
      (click)="$event.stopPropagation(); open.set(!open())"
      aria-label="More actions"
      [attr.aria-expanded]="open()"
    >
      <app-icon name="more" [size]="16" [stroke]="2.4" />
    </button>
    @if (open()) {
      <ul
        class="absolute right-0 z-20 mt-1 w-40 overflow-hidden rounded-lg border border-line bg-white py-1 text-[12px] shadow-lg"
      >
        @for (a of actions(); track a.id) {
          <li>
            <button
              type="button"
              class="block w-full px-3 py-2 text-left hover:bg-surface"
              [class.text-red-600]="a.danger"
              (click)="$event.stopPropagation(); open.set(false); action.emit(a.id)"
            >
              {{ a.label }}
            </button>
          </li>
        }
      </ul>
    }
  `,
})
export class KebabMenu {
  private readonly el = inject(ElementRef<HTMLElement>);
  readonly actions = input.required<MenuAction[]>();
  readonly action = output<string>();
  protected readonly open = signal(false);

  @HostListener('document:click', ['$event'])
  onDoc(e: MouseEvent): void {
    if (!this.el.nativeElement.contains(e.target as Node)) this.open.set(false);
  }
}
