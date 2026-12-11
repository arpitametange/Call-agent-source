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
  selector: 'app-filter-select',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative inline-block' },
  template: `
    <button
      type="button"
      (click)="open.set(!open())"
      [attr.aria-expanded]="open()"
      class="flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1 text-[12px] text-ink hover:border-brand-400"
      [class]="variant() === 'grey' ? 'bg-surface' : 'bg-white'"
    >
      @if (icon()) {
        <app-icon [name]="icon()" [size]="15" />
      }
      <span class="whitespace-nowrap">{{ display() }}</span>
      <app-icon name="chevron-down" [size]="14" class="ml-0.5" />
    </button>
    @if (open()) {
      <ul
        class="absolute z-20 mt-1 max-h-64 min-w-full overflow-y-auto rounded-md border border-line bg-white py-1 shadow-lg"
        [class]="align() === 'right' ? 'right-0' : 'left-0'"
      >
        @for (opt of options(); track opt) {
          <li>
            <button
              type="button"
              (click)="select(opt)"
              class="flex w-full items-center justify-between gap-3 px-3 py-1.5 text-left text-[12px] whitespace-nowrap hover:bg-brand-50"
              [class.text-brand-700]="opt === value()"
            >
              {{ opt }}
              @if (opt === value()) {
                <app-icon name="check" [size]="13" [stroke]="2" />
              }
            </button>
          </li>
        }
      </ul>
    }
  `,
})
export class FilterSelect {
  private readonly el = inject(ElementRef<HTMLElement>);
  readonly options = input.required<string[]>();
  readonly value = model.required<string>();
  readonly icon = input('sliders');
  readonly label = input('');
  readonly allValue = input('All');
  readonly prefix = input('');
  readonly variant = input<'grey' | 'white'>('grey');
  readonly align = input<'left' | 'right'>('right');
  protected readonly open = signal(false);
  protected readonly display = computed(() =>
    this.label() && this.value() === this.allValue() ? this.label() : this.prefix() + this.value(),
  );

  protected select(opt: string): void {
    this.value.set(opt);
    this.open.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    if (!this.el.nativeElement.contains(e.target as Node)) this.open.set(false);
  }
}
