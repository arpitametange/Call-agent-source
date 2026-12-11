import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../../../../components/icon/icon';
import { WizardActions } from '../../../../components/wizard-actions/wizard-actions';
import { AgentDraftService } from '../../../../core/services/agent-draft.service';

const SUGGESTIONS = [
  {
    label: 'Add Specific Examples For Handling Price Objections',
    text: `\n\nPrice Objections:\n- If the buyer says it is too expensive, acknowledge it and mention flexible payment plans\n- Offer a comparable option in a lower budget range`,
  },
  {
    label: 'Include Guidance For Multi-Property Comparisons',
    text: `\n\nComparisons:\n- When comparing properties, cover price, carpet area, possession date and amenities\n- Recommend at most 3 options at a time`,
  },
  {
    label: 'Define When To Escalate To Human Agents',
    text: `\n\nEscalation:\n- Transfer to a human when the buyer asks for a discount above 5%\n- Transfer when the caller is upset or asks for a manager`,
  },
];

@Component({
  selector: 'app-define-behavior-step',
  imports: [Icon, WizardActions],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid gap-4 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_340px]">
      <section class="flex flex-col rounded-xl bg-white p-4 sm:p-5">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2 class="wiz-title">Define Behavior</h2>
            <p class="wiz-sub">Configure how your AI agent thinks and responds</p>
          </div>
          <button
            type="button"
            class="btn-outline !px-4 !py-1.5 !text-[10.5px]"
            [disabled]="improving()"
            (click)="improve()"
          >
            <app-icon name="star4" [size]="13" class="text-brand-600" />
            {{ improving() ? 'Improving…' : 'Improve' }}
          </button>
        </div>

        <div class="mt-4 flex-1 rounded-lg bg-[#f4f4f5] p-3">
          <label for="instructions" class="wiz-title block pb-2">AI Instructions</label>
          <textarea
            id="instructions"
            class="h-[300px] w-full resize-none rounded-lg border border-line bg-white p-4 text-[11.5px] leading-[1.6] text-ink outline-none focus:border-brand-400 sm:h-[340px]"
            [value]="draft.instructions()"
            (input)="draft.instructions.set($any($event.target).value)"
          ></textarea>
          <div class="mt-1 text-right text-[10px] text-muted">
            {{ draft.instructions().length }} characters
          </div>
        </div>

        <app-wizard-actions
          class="pt-4"
          [nextDisabled]="draft.instructions().trim().length < 20"
          (back)="back()"
          (next)="next()"
        />
      </section>

      <aside class="self-start rounded-xl bg-white p-4">
        <h2 class="wiz-title flex items-center gap-1.5">
          <app-icon name="star4" [size]="14" class="text-brand-600" /> AI Suggestions
        </h2>
        <div class="mt-3 space-y-2 rounded-lg bg-gradient-to-b from-[#f4f4f5] to-[#f5edf9] p-2.5">
          @for (s of suggestions; track s.label) {
            <button
              type="button"
              (click)="apply(s)"
              [disabled]="applied().includes(s.label)"
              class="flex w-full items-center justify-between gap-2 rounded-md border border-line bg-white px-3 py-2.5 text-left text-[10.5px] text-ink transition hover:border-brand-300 disabled:opacity-60"
            >
              {{ s.label }}
              @if (applied().includes(s.label)) {
                <app-icon name="check" [size]="13" [stroke]="2.2" class="text-[#16a34a]" />
              }
            </button>
          }
        </div>

        <div class="mt-3 grid grid-cols-3 gap-2">
          <div class="rounded-lg border border-line p-2 text-center">
            <div class="text-[14px] font-semibold text-ink">
              <span class="text-[#f59e0b]">✦</span> {{ quality() }}
            </div>
            <div class="text-[9.5px] text-[#52525b]">Prompt Quality</div>
          </div>
          <div class="rounded-lg border border-line p-2 text-center">
            <div class="text-[14px] font-semibold text-ink">
              <span class="text-[10px] text-[#22c55e]">●</span> {{ clarity() }}
            </div>
            <div class="text-[9.5px] text-[#52525b]">Clarity Index</div>
          </div>
          <div class="rounded-lg border border-line p-2 text-center">
            <div class="text-[14px] font-semibold text-ink">
              <span class="text-[11px] text-brand-500">⊕</span> Pro
            </div>
            <div class="text-[9.5px] text-[#52525b]">Tone Score</div>
          </div>
        </div>
      </aside>
    </div>
  `,
})
export class DefineBehaviorStep {
  protected draft = inject(AgentDraftService);
  private router = inject(Router);

  suggestions = SUGGESTIONS;
  applied = signal<string[]>([]);
  improving = signal(false);

  // rough heuristic so the score reacts to what the user writes
  quality = computed(() => {
    const text = this.draft.instructions();
    const sections = (text.match(/:\n/g) ?? []).length;
    const bullets = (text.match(/\n- /g) ?? []).length;
    return Math.min(99, 60 + sections * 6 + bullets * 2);
  });
  clarity = computed(() =>
    this.quality() >= 85 ? 'High' : this.quality() >= 70 ? 'Medium' : 'Low',
  );

  apply(s: (typeof SUGGESTIONS)[number]) {
    this.draft.instructions.update((t) => t.trimEnd() + s.text);
    this.applied.update((a) => [...a, s.label]);
  }

  improve() {
    this.improving.set(true);
    setTimeout(() => {
      const name = this.draft.agentName();
      this.draft.instructions.update((t) =>
        t.includes('Tone:')
          ? t
          : `${t.trimEnd()}\n\nTone:\n- Introduce yourself as ${name}\n- Keep answers under 3 sentences\n- Confirm details back to the caller before booking`,
      );
      this.improving.set(false);
    }, 700);
  }

  back() {
    this.router.navigate(['/agents/create/basic']);
  }

  next() {
    this.draft.complete(1);
    this.router.navigate(['/agents/create/voice']);
  }
}
