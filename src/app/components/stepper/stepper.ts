import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export interface StepperItem {
  title: string;
  subtitle: string;
}

@Component({
  selector: 'app-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="no-scrollbar flex overflow-x-auto border-b border-line bg-[#f4f4f5]">
      @for (s of steps(); track s.title; let i = $index) {
        @let state =
          i < completed() && i !== current() ? 'done' : i === current() ? 'current' : 'todo';
        <li class="min-w-[150px] flex-1 border-r border-line last:border-r-0">
          <button
            type="button"
            (click)="select.emit(i)"
            [disabled]="state === 'todo' && i > completed()"
            class="relative flex h-full w-full items-center gap-2 px-4 py-2 text-left disabled:cursor-not-allowed"
            [class.bg-white]="state === 'current'"
            [attr.aria-current]="state === 'current' ? 'step' : null"
          >
            @if (state === 'done') {
              <svg width="20" height="20" viewBox="0 0 24 24" class="shrink-0" aria-hidden="true">
                <path
                  d="m4 13 5 5L20 6"
                  fill="none"
                  stroke="#16a34a"
                  stroke-width="2.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            }
            <span class="min-w-0 flex-1">
              <span
                class="block text-[9px] font-medium tracking-wide uppercase"
                [class]="
                  state === 'done'
                    ? 'text-[#16a34a]'
                    : state === 'current'
                      ? 'text-brand-600'
                      : 'text-[#52525b]'
                "
              >
                {{
                  state === 'done'
                    ? 'Completed'
                    : state === 'current'
                      ? 'Current'
                      : 'Step ' + (i + 1)
                }}
              </span>
              <span
                class="block truncate text-[12px] font-medium tracking-wide text-ink uppercase"
                >{{ s.title }}</span
              >
              <span class="block truncate text-[11px] text-[#52525b]">{{ s.subtitle }}</span>
            </span>
            @if (state === 'current') {
              <span class="flex shrink-0 gap-0.5 self-end pb-1" aria-hidden="true">
                <span class="size-1.5 bg-[#d4d4d8]"></span><span class="size-1.5 bg-ink"></span>
                <span class="size-1.5 bg-[#d4d4d8]"></span
                ><span class="size-1.5 bg-[#d4d4d8]"></span>
              </span>
              <span class="absolute inset-x-0 bottom-0 h-0.5 bg-ink"></span>
            }
          </button>
        </li>
      }
    </ol>
  `,
})
export class Stepper {
  readonly steps = input.required<StepperItem[]>();
  readonly current = input(0);
  readonly completed = input(0);
  readonly select = output<number>();
}
