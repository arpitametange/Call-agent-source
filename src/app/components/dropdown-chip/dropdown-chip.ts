import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  computed,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-dropdown-chip',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative inline-block' },
  template: `
    <button
      type="button"
      (click)="open.set(!open())"
      [attr.aria-expanded]="open()"
      class="flex h-8 items-center gap-1.5 rounded-md border bg-white px-2.5 text-[11px] whitespace-nowrap text-ink transition hover:border-brand-400"
      [class]="value() && clearable() ? 'border-brand-400 text-brand-700' : 'border-line'"
    >
      @if (icon()) {
        <app-icon [name]="icon()" [size]="13" />
      }
      {{ text() }}
      <app-icon name="chevron-down" [size]="13" />
    </button>
    @if (open()) {
      <ul
        class="absolute left-0 z-30 mt-1 max-h-64 min-w-[150px] overflow-auto rounded-lg border border-line bg-white py-1 shadow-lg"
      >
        @if (clearable()) {
          <li>
            <button
              type="button"
              class="block w-full px-3 py-1.5 text-left text-[12px] text-muted hover:bg-surface"
              (click)="pick('')"
            >
              All
            </button>
          </li>
        }
        @for (o of options(); track o) {
          <li>
            <button
              type="button"
              class="flex w-full items-center justify-between gap-3 px-3 py-1.5 text-left text-[12px] hover:bg-surface"
              [class.text-brand-700]="o === value()"
              (click)="pick(o)"
            >
              {{ o }}
              @if (o === value()) {
                <app-icon name="check" [size]="13" [stroke]="2" />
              }
            </button>
          </li>
        }
      </ul>
    }
  `,
})
export class DropdownChip {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly label = input.required<string>();
  readonly options = input.required<string[]>();
  readonly icon = input('');
  readonly prefix = input('');
  readonly clearable = input(true);
  readonly value = model('');

  protected readonly open = signal(false);
  protected readonly text = computed(() => {
    const v = this.value();
    if (!v) return this.label();
    return this.prefix() ? `${this.prefix()}: ${v}` : v;
  });

  protected pick(v: string) {
    this.value.set(v);
    this.open.set(false);
  }

  @HostListener('document:click', ['$event'])
  closeOnOutsideClick(e: MouseEvent) {
    if (!this.host.nativeElement.contains(e.target as Node)) this.open.set(false);
  }
}
