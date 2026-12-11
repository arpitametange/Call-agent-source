import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-funnel-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="space-y-2.5">
      @for (s of stages(); track s.label) {
        <li
          class="grid grid-cols-[120px_1fr_56px] items-center gap-3 text-[12px] sm:grid-cols-[150px_1fr_64px]"
        >
          <span class="truncate text-[#3f3f46]">{{ s.label }}</span>
          <span class="flex justify-center">
            <span
              class="h-7 rounded-md transition-all"
              [style.width.%]="s.width"
              [style.background]="s.color"
            ></span>
          </span>
          <span class="text-right">
            <span class="block font-medium text-ink">{{ s.value.toLocaleString() }}</span>
            <span class="block text-[10px] text-muted">{{ s.pct }}</span>
          </span>
        </li>
      }
    </ul>
  `,
})
export class FunnelChart {
  readonly data = input.required<{ label: string; value: number }[]>();
  private readonly colors = ['#6d3fe0', '#7c55e8', '#8d6cef', '#a48cf4', '#c0b0f8'];
  protected readonly stages = computed(() => {
    const d = this.data();
    const top = d[0]?.value || 1;
    return d.map((s, i) => ({
      ...s,
      width: Math.max(12, Math.sqrt(s.value / top) * 100),
      pct: i === 0 ? '100%' : ((s.value / top) * 100).toFixed(1) + '%',
      color: this.colors[i % this.colors.length],
    }));
  });
}
