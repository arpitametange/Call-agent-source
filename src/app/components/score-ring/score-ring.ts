import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-score-ring',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 120 120"
      role="img"
      [attr.aria-label]="label() + ' ' + value()"
    >
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke="#e4e4e7"
        [attr.stroke-width]="thickness()"
      />
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke="#15803d"
        [attr.stroke-width]="thickness()"
        stroke-linecap="round"
        [attr.stroke-dasharray]="circ"
        [attr.stroke-dashoffset]="offset()"
        transform="rotate(-90 60 60)"
        class="ring"
      />
      <text x="60" y="62" text-anchor="middle" class="fill-ink text-[30px] font-medium">
        {{ value() }}
      </text>
      <text
        x="60"
        y="80"
        text-anchor="middle"
        class="fill-ink text-[9px] font-medium tracking-wide"
      >
        {{ label() }}
      </text>
    </svg>
  `,
  styles: `
    .ring {
      transition: stroke-dashoffset 0.8s ease;
    }
  `,
})
export class ScoreRing {
  readonly value = input.required<number>();
  readonly label = input('AI SCORE');
  readonly size = input(140);
  readonly thickness = input(9);
  protected readonly circ = 2 * Math.PI * 50;
  protected readonly offset = computed(() => this.circ * (1 - this.value() / 100));
}
