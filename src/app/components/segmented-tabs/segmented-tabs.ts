import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

@Component({
  selector: 'app-segmented-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="inline-flex rounded-md bg-surface p-1" role="tablist">
      @for (opt of options(); track opt) {
        <button
          type="button"
          role="tab"
          [attr.aria-selected]="value() === opt"
          (click)="value.set(opt)"
          class="rounded px-5 py-1 text-[13px] transition sm:px-7"
          [class]="
            value() === opt
              ? 'bg-white text-ink shadow-sm font-medium'
              : 'text-[#4b4b52] hover:text-ink'
          "
        >
          {{ opt }}
        </button>
      }
    </div>
  `,
})
export class SegmentedTabs {
  readonly options = input.required<string[]>();
  readonly value = model.required<string>();
}
