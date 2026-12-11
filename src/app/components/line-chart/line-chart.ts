import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { ChartPoint } from '../../core/models/models';

// smooth curve through the points (catmull-rom converted to bezier)
function smooth(pts: [number, number][]): string {
  if (!pts.length) return '';
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

@Component({
  selector: 'app-line-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.viewBox]="'0 0 ' + W + ' ' + H"
      class="block h-auto w-full select-none"
      role="img"
      [attr.aria-label]="ariaLabel()"
    >
      <defs>
        <linearGradient id="lc-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d4d4d8" stop-opacity=".9" />
          <stop offset="1" stop-color="#f4f4f5" stop-opacity=".1" />
        </linearGradient>
        <linearGradient id="lc-col" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#dbeafe" />
          <stop offset="1" stop-color="#93c5fd" />
        </linearGradient>
      </defs>

      @for (t of ticks; track t) {
        <text
          [attr.x]="PL - 14"
          [attr.y]="y(t) + 4"
          text-anchor="end"
          class="fill-[#3f3f46] text-[11px]"
        >
          {{ t }}
        </text>
      }

      <path [attr.d]="areaPath()" fill="url(#lc-area)" />
      <path [attr.d]="secondaryPath()" fill="none" stroke="#d4d4d8" stroke-width="1.5" />

      @for (p of primaryPts(); track $index) {
        <line
          [attr.x1]="p[0]"
          [attr.x2]="p[0]"
          [attr.y1]="secondaryPts()[$index][1]"
          [attr.y2]="H - PB"
          stroke="#a1a1aa"
          stroke-dasharray="4 4"
          stroke-width="1"
        />
      }

      @if (selected() !== null) {
        <rect
          [attr.x]="primaryPts()[selected()!][0] - 12"
          [attr.y]="primaryPts()[selected()!][1]"
          width="24"
          [attr.height]="H - PB - primaryPts()[selected()!][1]"
          fill="url(#lc-col)"
        />
      }

      <path [attr.d]="primaryPath()" fill="none" stroke="#3b9cff" stroke-width="1.5" />

      @for (p of secondaryPts(); track $index) {
        <circle
          [attr.cx]="p[0]"
          [attr.cy]="p[1]"
          r="4.5"
          fill="#fff"
          stroke="#d4d4d8"
          stroke-width="1.2"
        />
      }
      @for (p of primaryPts(); track $index) {
        <g
          class="cursor-pointer"
          (click)="selected.set($index)"
          (mouseenter)="hover.set($index)"
          (mouseleave)="hover.set(null)"
        >
          <circle [attr.cx]="p[0]" [attr.cy]="p[1]" r="12" fill="transparent" />
          <circle
            [attr.cx]="p[0]"
            [attr.cy]="p[1]"
            [attr.r]="$index === highlight() ? 6 : 4.5"
            fill="#fff"
            stroke="#3b9cff"
            stroke-width="1.4"
          />
          @if ($index === highlight()) {
            <circle [attr.cx]="p[0]" [attr.cy]="p[1]" r="3.5" fill="#1d7fe6" />
          }
        </g>
        <text
          [attr.x]="p[0]"
          [attr.y]="H - 6"
          text-anchor="middle"
          class="fill-[#3f3f46] text-[12px]"
        >
          {{ primary()[$index].label }}
        </text>
      }

      @if (hover() !== null) {
        @let i = hover()!;
        @let p = primaryPts()[i];
        <g
          [attr.transform]="
            'translate(' +
            Math.min(Math.max(p[0] - 52, PL), W - 112) +
            ',' +
            Math.max(p[1] - 58, 2) +
            ')'
          "
        >
          <rect width="104" height="44" rx="6" fill="#18181b" />
          <text x="10" y="18" class="fill-white text-[11px]">
            {{ primary()[i].label }} · Conv {{ primary()[i].value }}
          </text>
          <text x="10" y="34" class="fill-[#a1a1aa] text-[11px]">
            Calls {{ secondary()[i].value }}
          </text>
        </g>
      }
    </svg>
  `,
})
export class LineChart {
  readonly primary = input.required<ChartPoint[]>();
  readonly secondary = input.required<ChartPoint[]>();
  readonly max = input(400);
  readonly ariaLabel = input('Line chart');
  readonly selected = signal<number | null>(3);
  readonly hover = signal<number | null>(null);

  protected readonly W = 470;
  protected readonly H = 240;
  protected readonly PL = 56;
  protected readonly PR = 14;
  protected readonly PT = 16;
  protected readonly PB = 34;
  protected readonly ticks = [400, 350, 300, 250, 200, 150, 100, 0];
  protected readonly Math = Math;

  protected y(v: number): number {
    // the design puts 0 one step below 100 on this axis, so 0 is drawn where 50 would be
    const val = v === 0 ? 50 : v;
    return this.PT + (1 - (val - 50) / (this.max() - 50)) * (this.H - this.PT - this.PB - 6);
  }

  private pts(series: ChartPoint[]): [number, number][] {
    const n = series.length;
    const span = this.W - this.PL - this.PR;
    return series.map((p, i) => [
      this.PL + (n === 1 ? span / 2 : (i * span) / (n - 1)),
      this.y(p.value),
    ]);
  }

  protected readonly primaryPts = computed(() => this.pts(this.primary()));
  protected readonly secondaryPts = computed(() => this.pts(this.secondary()));
  protected readonly primaryPath = computed(() => smooth(this.primaryPts()));
  protected readonly secondaryPath = computed(() => smooth(this.secondaryPts()));
  protected readonly areaPath = computed(() => {
    const p = this.secondaryPts();
    if (!p.length) return '';
    const base = this.H - this.PB;
    return `${smooth(p)} L${p[p.length - 1][0]},${base} L${p[0][0]},${base} Z`;
  });
  protected readonly highlight = computed(() => this.hover() ?? this.selected() ?? 4);
}
