import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Avatar } from '../avatar/avatar';
import { LiveCall } from '../../core/models/models';

@Component({
  selector: 'app-live-call-row',
  imports: [Avatar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div
      class="flex flex-col gap-3 rounded-xl border border-line bg-white px-4 py-3 md:flex-row md:items-center"
    >
      <div class="flex min-w-0 flex-1 items-center gap-4">
        <app-avatar [name]="call().name" [color]="call().color" [size]="32" />
        <div class="min-w-0 flex-1">
          <div class="truncate text-[14px] font-medium text-ink">{{ call().name }}</div>
          <div class="truncate text-[12px] text-[#4b4b52]">
            Agent: {{ call().agent }} · {{ call().duration }}
          </div>
        </div>
        <span class="flex shrink-0 items-center gap-3 md:mr-3">
          <span class="flex h-4 items-end gap-[3px]" aria-label="Audio activity">
            @for (h of bars; track $index) {
              <span
                class="w-[2px] rounded-full bg-sky animate-pulse"
                [style.height.%]="h"
                [style.animation-delay.ms]="$index * 120"
              ></span>
            }
          </span>
          <span class="rounded px-1.5 py-0.5 text-[11px] font-medium" [class]="chip()"
            >{{ call().confidence }}%</span
          >
        </span>
      </div>
      <div class="grid grid-cols-3 gap-2 md:flex md:gap-3">
        <button
          type="button"
          class="btn-outline py-2 text-[11px] md:w-[72px]"
          (click)="listen.emit(call())"
        >
          Listen
        </button>
        <button
          type="button"
          class="btn-outline py-2 text-[11px] md:w-[72px]"
          (click)="join.emit(call())"
        >
          Join
        </button>
        <button
          type="button"
          class="btn-outline py-2 text-[11px] hover:!border-red-400 hover:!text-red-600 md:w-[72px]"
          (click)="end.emit(call())"
        >
          End Call
        </button>
      </div>
    </div>
  `,
})
export class LiveCallRow {
  readonly call = input.required<LiveCall>();
  readonly listen = output<LiveCall>();
  readonly join = output<LiveCall>();
  readonly end = output<LiveCall>();
  protected readonly bars = [100, 100, 100, 100, 100, 100];
  protected readonly chip = computed(() => {
    const c = this.call().confidence;
    return c >= 85
      ? 'bg-[#d9f7df] text-[#15803d]'
      : c >= 65
        ? 'bg-[#fbe9dc] text-[#9a5b2e]'
        : 'bg-[#fde2e2] text-[#b91c1c]';
  });
}
