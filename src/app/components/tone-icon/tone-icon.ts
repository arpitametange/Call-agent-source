import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Icon } from '../icon/icon';
import { Tone } from '../../core/models/models';

export const TONES: Record<Tone, { bg: string; fg: string }> = {
  orange: { bg: '#fff1ea', fg: '#f0602b' },
  blue: { bg: '#eef2ff', fg: '#3b5bdb' },
  teal: { bg: '#e8f8f5', fg: '#14a38b' },
  purple: { bg: '#f3efff', fg: '#6d3fe0' },
  red: { bg: '#fff0f0', fg: '#ef4444' },
  amber: { bg: '#fff8e6', fg: '#d99a1e' },
  sky: { bg: '#e8f7ff', fg: '#0ea5e9' },
  green: { bg: '#eafaf0', fg: '#16a34a' },
};

@Component({
  selector: 'app-tone-icon',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="grid place-items-center rounded-lg"
      [style.width.px]="size()"
      [style.height.px]="size()"
      [style.background]="c().bg"
      [style.color]="c().fg"
    >
      <app-icon [name]="icon()" [size]="size() * 0.55" [stroke]="1.7" />
    </span>
  `,
})
export class ToneIcon {
  readonly icon = input.required<string>();
  readonly tone = input<Tone>('purple');
  readonly size = input(36);
  protected readonly c = computed(() => TONES[this.tone()] ?? TONES.purple);
}
