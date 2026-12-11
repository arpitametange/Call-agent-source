import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

@Component({
  selector: 'app-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="checked()"
      [attr.aria-label]="label()"
      (click)="checked.set(!checked())"
      class="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition"
      [class]="checked() ? 'border-[#bbf7d0] bg-[#dcfce7]' : 'border-line bg-[#e4e4e7]'"
    >
      <span
        class="absolute size-3.5 rounded-full shadow transition-all"
        [class]="checked() ? 'left-[18px] bg-[#16a34a]' : 'left-0.5 bg-white'"
      ></span>
    </button>
  `,
})
export class Toggle {
  readonly checked = model(false);
  readonly label = input('');
}
