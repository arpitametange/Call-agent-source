import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

export interface TrendSeries {
  name: string;
  color: string;
  values: number[];
}

@Component({
  selector: 'app-trend-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.viewBox]="'0 0 ' + W + ' ' + H"
      class="block h-auto w-full select-none"
      role="img"
      [attr.aria-label]="ariaLabel()"
      (mouseleave)="hover.set(null)"
    >
      @for (t of ticks(); track t) {
        <line
          [attr.x1]="PL"
          [attr.x2]="W - PR"
          [attr.y1]="y(t)"
          [attr.y2]="y(t)"
          stroke="#ececef"
        />
        <text
          [attr.x]="PL - 8"
          [attr.y]="y(t) + 4"
          text-anchor="end"
          class="fill-[#52525b] text-[10px]"
        >
          {{ t }}
        </text>
      }
      @if (hover() !== null) {
        <line
          [attr.x1]="x(hover()!)"
          [attr.x2]="x(hover()!)"
          [attr.y1]="PT"
          [attr.y2]="H - PB"
          stroke="#a1a1aa"
          stroke-dasharray="3 3"
        />
      }
      @for (s of series(); track s.name) {
        <polyline
          [attr.points]="points(s)"
          fill="none"
          [attr.stroke]="s.color"
          stroke-width="2"
          stroke-linejoin="round"
        />
        @for (v of s.values; track $index) {
          <circle
            [attr.cx]="x($index)"
            [attr.cy]="y(v)"
            [attr.r]="hover() === $index ? 4 : 2.5"
            fill="#fff"
            [attr.stroke]="s.color"
            stroke-width="1.5"
          />
        }
      }
      @for (l of labels(); track l) {
        <rect
          [attr.x]="x($index) - step() / 2"
          [attr.y]="PT"
          [attr.width]="step()"
          [attr.height]="H - PT - PB"
          fill="transparent"
          (mouseenter)="hover.set($index)"
        />
        <text
          [attr.x]="x($index)"
          [attr.y]="H - 6"
          text-anchor="middle"
          class="fill-[#52525b] text-[11px]"
        >
          {{ l }}
        </text>
      }
      @if (hover() !== null) {
        @let i = hover()!;
        <g [attr.transform]="'translate(' + Math.min(x(i) + 8, W - 128) + ',' + PT + ')'">
          <rect width="120" [attr.height]="18 + series().length * 15" rx="6" fill="#18181b" />
          <text x="8" y="14" class="fill-white text-[10px] font-medium">{{ labels()[i] }}</text>
          @for (s of series(); track s.name; let k = $index) {
            <circle cx="12" [attr.cy]="26 + k * 15" r="3" [attr.fill]="s.color" />
            <text x="20" [attr.y]="29 + k * 15" class="fill-[#e4e4e7] text-[10px]">
              {{ s.name }}: {{ s.values[i] }}
            </text>
          }
        </g>
      }
    </svg>
  `,
})
export class TrendChart {
  readonly labels = input.required<string[]>();
  readonly series = input.required<TrendSeries[]>();
  readonly ariaLabel = input('Trend chart');
  protected readonly hover = signal<number | null>(null);
  protected readonly Math = Math;
  protected readonly W = 520;
  protected readonly H = 220;
  protected readonly PL = 36;
  protected readonly PR = 12;
  protected readonly PT = 10;
  protected readonly PB = 26;

  protected readonly max = computed(() => {
    const m = Math.max(...this.series().flatMap((s) => s.values), 1);
    const step = Math.pow(10, Math.floor(Math.log10(m)));
    return Math.ceil(m / step) * step;
  });
  protected readonly ticks = computed(() =>
    [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(this.max() * f)).reverse(),
  );
  protected readonly step = computed(
    () => (this.W - this.PL - this.PR) / Math.max(this.labels().length - 1, 1),
  );

  protected x(i: number): number {
    return this.PL + i * this.step();
  }
  protected y(v: number): number {
    return this.PT + (1 - v / this.max()) * (this.H - this.PT - this.PB);
  }
  protected points(s: TrendSeries): string {
    return s.values.map((v, i) => `${this.x(i)},${this.y(v)}`).join(' ');
  }
}
