import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Icon } from '../icon/icon';
import { ActivityItem, ActivityKind } from '../../core/models/models';

const STYLE: Record<ActivityKind, { icon: string; bg: string; fg: string }> = {
  booked: { icon: 'calendar', bg: '#dcfce7', fg: '#16a34a' },
  'hot-lead': { icon: 'sparkles', bg: '#ffedd5', fg: '#ea580c' },
  escalation: { icon: 'user-check', bg: '#dbeafe', fg: '#2563eb' },
  risk: { icon: 'alert', bg: '#fee2e2', fg: '#dc2626' },
};

@Component({
  selector: 'app-activity-card',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <article class="rounded-md bg-surface p-3">
      <div class="flex gap-3">
        <span
          class="grid size-9 shrink-0 place-items-center rounded-md"
          [style.background]="style().bg"
          [style.color]="style().fg"
        >
          <app-icon [name]="style().icon" [size]="20" />
        </span>
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <h4 class="text-[12px] font-medium text-ink">{{ item().title }}</h4>
            <span class="text-[12px] text-[#4b4b52]">{{ item().time }}</span>
          </div>
          <p class="mt-0.5 text-[11px] leading-snug text-[#4b4b52]">{{ item().description }}</p>
        </div>
      </div>
      <div class="mt-3 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          class="btn-outline min-w-[96px] py-2 text-[11px]"
          (click)="viewDetails.emit(item())"
        >
          View Details
        </button>
        <button
          type="button"
          class="btn-outline min-w-[104px] py-2 text-[11px]"
          (click)="openTranscript.emit(item())"
        >
          Open Transcript
        </button>
      </div>
    </article>
  `,
})
export class ActivityCard {
  readonly item = input.required<ActivityItem>();
  readonly viewDetails = output<ActivityItem>();
  readonly openTranscript = output<ActivityItem>();
  protected readonly style = computed(() => STYLE[this.item().kind]);
}
