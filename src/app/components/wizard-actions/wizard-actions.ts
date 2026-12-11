import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-wizard-actions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex justify-end gap-2' },
  template: `
    @if (showBack()) {
      <button
        type="button"
        class="btn-outline min-w-[84px] !py-2 !text-[11px]"
        (click)="back.emit()"
      >
        {{ backLabel() }}
      </button>
    }
    <button
      type="button"
      class="btn-dark min-w-[96px] !py-2 !text-[11px] disabled:cursor-not-allowed disabled:opacity-40"
      [disabled]="nextDisabled()"
      (click)="next.emit()"
    >
      {{ nextLabel() }}
    </button>
  `,
})
export class WizardActions {
  readonly showBack = input(true);
  readonly backLabel = input('Back');
  readonly nextLabel = input('Next');
  readonly nextDisabled = input(false);
  readonly back = output<void>();
  readonly next = output<void>();
}
