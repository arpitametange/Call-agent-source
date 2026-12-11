import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Icon } from '../icon/icon';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (toast.current(); as t) {
      <div
        role="status"
        aria-live="polite"
        class="toast-in fixed bottom-8 left-1/2 z-[60] flex w-[calc(100%-32px)] max-w-[400px] -translate-x-1/2 items-center gap-4 rounded-2xl border border-line bg-white py-3 pr-3 pl-4 shadow-[0_18px_40px_-12px_rgba(34,197,94,.35)]"
      >
        @if (t.kind === 'success') {
          <svg width="40" height="40" viewBox="0 0 40 40" class="shrink-0" aria-hidden="true">
            <path
              fill="#22c55e"
              d="M20 2l4 3.2 5-.6 2 4.6 4.6 2-.6 5L38 20l-3.2 4 .6 5-4.6 2-2 4.6-5-.6L20 38l-4-3.2-5 .6-2-4.6-4.6-2 .6-5L2 20l3.2-4-.6-5 4.6-2 2-4.6 5 .6z"
            />
            <path
              d="m13.5 20.5 4.5 4.5 8.5-9"
              fill="none"
              stroke="#fff"
              stroke-width="2.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        } @else {
          <span
            class="grid size-9 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700"
            ><app-icon name="check" [size]="18" [stroke]="2"
          /></span>
        }
        <div class="min-w-0 flex-1">
          <div class="text-[14px] font-medium text-ink">{{ t.title }}</div>
          @if (t.text) {
            <div class="text-[12px] text-[#52525b]">{{ t.text }}</div>
          }
        </div>
        <span class="h-8 w-px bg-line"></span>
        <button
          type="button"
          class="p-1 text-ink hover:text-brand-700"
          (click)="toast.dismiss()"
          aria-label="Dismiss"
        >
          <app-icon name="x" [size]="18" />
        </button>
      </div>
    }
  `,
  styles: `
    .toast-in {
      animation: toast-in 0.25s ease-out;
    }
    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translate(-50%, 12px);
      }
      to {
        opacity: 1;
        transform: translate(-50%, 0);
      }
    }
  `,
})
export class Toast {
  protected readonly toast = inject(ToastService);
}
