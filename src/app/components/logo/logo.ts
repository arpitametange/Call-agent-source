import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="inline-flex items-center gap-3">
      <span
        class="grid place-items-center rounded-lg bg-[#2b2b30] shadow-sm"
        [style.width.px]="size()"
        [style.height.px]="size()"
      >
        <svg
          [attr.width]="size() * 0.55"
          [attr.height]="size() * 0.55"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M4 3h7a4.5 4.5 0 0 1 1.6 8.7L16 17h-4.2l-3-4.6H8V17H4z" fill="#fff" />
          <path d="M4 17 11 9.5 8 9.5z" fill="#9ca3af" />
        </svg>
      </span>
      @if (showText()) {
        <span class="font-display text-lg font-bold tracking-tight text-ink sm:text-xl"
          >CALL AGENT</span
        >
      }
    </span>
  `,
})
export class Logo {
  readonly size = input(32);
  readonly showText = input(false);
}
