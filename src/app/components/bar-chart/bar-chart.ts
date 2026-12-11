import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { ChartPoint } from '../../core/models/models';

@Component({
  selector: 'app-bar-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.viewBox]="'0 0 ' + W + ' ' + H"
      class="block h-auto w-full select-none"
      role="img"
      [attr.aria-label]="ariaLabel()"
    >
      @for (t of ticks(); track t) {
        <line
          [attr.x1]="PL"
          [attr.x2]="W - PR"
          [attr.y1]="y(t)"
          [attr.y2]="y(t)"
          stroke="#e4e4e7"
          stroke-width="1"
        />
        <text
          [attr.x]="PL - 12"
          [attr.y]="y(t) + 4"
          text-anchor="end"
          class="fill-[#3f3f46] text-[11px]"
        >
          {{ t }}
        </text>
      }
      @for (b of bars(); track b.label) {
        <g (mouseenter)="hover.set($index)" (mouseleave)="hover.set(null)">
          <rect
            [attr.x]="b.x"
            [attr.y]="b.y"
            [attr.width]="b.w"
            [attr.height]="b.h"
            [attr.fill]="color()"
            [attr.opacity]="hover() === null || hover() === $index ? 1 : 0.55"
            class="transition-opacity"
          />
          @if (hover() === $index) {
            <text
              [attr.x]="b.x + b.w / 2"
              [attr.y]="b.y - 6"
              text-anchor="middle"
              class="fill-ink text-[12px] font-medium"
            >
              {{ b.value }}
            </text>
          }
          <text
            [attr.x]="b.x + b.w / 2"
            [attr.y]="H - 6"
            text-anchor="middle"
            class="fill-[#3f3f46] text-[12px]"
          >
            {{ b.label }}
          </text>
        </g>
      }
    </svg>
  `,
})
export class BarChart {
  readonly data = input.required<ChartPoint[]>();
  readonly max = input(100);
  readonly step = input(25);
  readonly color = input('#7357e8');
  readonly ariaLabel = input('Bar chart');
  protected readonly hover = signal<number | null>(null);

  protected readonly W = 470;
  protected readonly H = 240;
  protected readonly PL = 40;
  protected readonly PR = 10;
  protected readonly PT = 12;
  protected readonly PB = 30;

  protected readonly ticks = computed(() => {
    const out: number[] = [];
    for (let v = this.max(); v >= 0; v -= this.step()) out.push(v);
    return out;
  });

  protected y(v: number): number {
    return this.PT + (1 - v / this.max()) * (this.H - this.PT - this.PB);
  }

  protected readonly bars = computed(() => {
    const d = this.data();
    const slot = (this.W - this.PL - this.PR) / d.length;
    const w = Math.min(34, slot * 0.42);
    return d.map((p, i) => {
      const y = this.y(p.value);
      return {
        label: p.label,
        value: p.value,
        x: this.PL + slot * i + (slot - w) / 2,
        y,
        w,
        h: this.H - this.PB - y,
      };
    });
  });
}
