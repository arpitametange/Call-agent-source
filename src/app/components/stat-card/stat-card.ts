import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icon } from '../icon/icon';
import { StatMetric } from '../../core/models/models';

@Component({
  selector: 'app-stat-card',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="panel h-full p-1.5">
      <div class="flex items-center gap-2 px-1.5 pt-1 pb-2 text-[13px] sm:text-[15px] text-ink">
        <app-icon [name]="stat().icon" [size]="20" />
        <span class="truncate">{{ stat().label }}</span>
      </div>
      <div class="rounded-md bg-surface px-3 py-3 sm:px-4">
        <div class="text-[22px] leading-tight sm:text-[26px] font-medium text-ink">
          {{ stat().value }}
        </div>
        <div
          class="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-[13px] text-[#4b4b52]"
        >
          <span
            class="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[12px] font-medium"
            [class]="
              stat().trend === 'up' ? 'bg-[#d9f7df] text-[#15803d]' : 'bg-[#fde2e2] text-[#b91c1c]'
            "
          >
            <svg
              width="9"
              height="8"
              viewBox="0 0 10 8"
              aria-hidden="true"
              [style.transform]="stat().trend === 'down' ? 'rotate(180deg)' : null"
            >
              <path d="M5 0 10 8H0z" [attr.fill]="stat().trend === 'up' ? '#16a34a' : '#dc2626'" />
            </svg>
            {{ stat().delta }}
          </span>
          {{ stat().caption }}
        </div>
      </div>
    </div>
  `,
})
export class StatCard {
  readonly stat = input.required<StatMetric>();
}
