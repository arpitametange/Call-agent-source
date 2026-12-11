import { ChangeDetectionStrategy, Component, HostListener, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-modal',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div
        class="fixed inset-0 z-50 flex bg-black/25 p-3 sm:p-4"
        [class]="
          position() === 'right' ? 'items-stretch justify-end' : 'items-center justify-center'
        "
        (click)="close.emit()"
      >
        <section
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="title()"
          class="flex max-h-full w-full flex-col overflow-hidden rounded-2xl border-4 border-[#e9e9eb] bg-white shadow-2xl"
          [style.max-width.px]="width()"
          (click)="$event.stopPropagation()"
        >
          <header class="flex items-center gap-2 border-b border-line bg-[#fafafa] px-4 py-3">
            <app-icon name="list" [size]="18" />
            <h2
              class="flex-1 text-[13px] font-medium tracking-wide text-ink"
              [class.uppercase]="uppercase()"
            >
              {{ title() }}
            </h2>
            <button
              type="button"
              class="grid size-8 place-items-center rounded-full bg-white shadow-sm hover:text-brand-700"
              (click)="close.emit()"
              aria-label="Close"
            >
              <app-icon name="x" [size]="16" />
            </button>
          </header>
          <div class="min-h-0 flex-1 overflow-y-auto"><ng-content /></div>
          <ng-content select="[modal-footer]" />
        </section>
      </div>
    }
  `,
})
export class Modal {
  readonly open = input(false);
  readonly title = input('');
  readonly width = input(520);
  readonly uppercase = input(true);
  readonly position = input<'center' | 'right'>('center');
  readonly close = output<void>();

  @HostListener('document:keydown.escape')
  onEsc(): void {
    if (this.open()) this.close.emit();
  }
}
