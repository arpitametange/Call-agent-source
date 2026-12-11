import { ChangeDetectionStrategy, Component, input, model, signal } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-chip-input',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-wrap items-center gap-2">
      @for (c of chips(); track c) {
        <span
          class="group inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1 text-[11px] text-ink"
        >
          {{ c }}
          <button
            type="button"
            class="text-muted opacity-60 hover:text-red-600 group-hover:opacity-100"
            (click)="remove(c)"
            [attr.aria-label]="'Remove ' + c"
          >
            <app-icon name="x" [size]="11" [stroke]="2" />
          </button>
        </span>
      }
      @if (adding()) {
        <input
          #inp
          autofocus
          class="w-36 rounded-full border border-brand-400 px-3 py-1 text-[11px] outline-none"
          [placeholder]="addLabel()"
          (keydown.enter)="$event.preventDefault(); add(inp.value)"
          (keydown.escape)="adding.set(false)"
          (blur)="add(inp.value)"
        />
      } @else {
        <button
          type="button"
          class="rounded-full border border-line px-3 py-1 text-[11px] text-ink hover:border-brand-400"
          (click)="adding.set(true)"
        >
          + {{ addLabel() }}
        </button>
      }
    </div>
  `,
})
export class ChipInput {
  readonly chips = model<string[]>([]);
  readonly addLabel = input('Add');
  protected readonly adding = signal(false);

  protected add(v: string): void {
    const t = v.trim();
    if (t && !this.chips().includes(t)) this.chips.update((c) => [...c, t]);
    this.adding.set(false);
  }

  protected remove(c: string): void {
    this.chips.update((l) => l.filter((x) => x !== c));
  }
}
