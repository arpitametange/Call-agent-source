import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../../../../components/icon/icon';
import { Toggle } from '../../../../components/toggle/toggle';
import { WizardActions } from '../../../../components/wizard-actions/wizard-actions';
import {
  AgentDraftService,
  BehaviorSettings,
  HANDLING_RULES,
} from '../../../../core/services/agent-draft.service';

const TONES = ['Friendly', 'Professional', 'Premium', 'Sales-focused', 'Formal', 'Casual'];
const PERSONALITIES = ['Conversational', 'Polite', 'Confident', 'Helpful', 'Empathetic', 'Smart'];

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
  imports: [Icon, Toggle, WizardActions],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './define-behavior.html',
})
export class DefineBehaviorStep {
  protected draft = inject(AgentDraftService);
  private router = inject(Router);

  tones = TONES;
  personalities = PERSONALITIES;
  rules = HANDLING_RULES;
  suggestions = SUGGESTIONS;

  applied = signal<string[]>([]);
  improving = signal(false);
  // once the user types in the advanced prompt we stop regenerating it from simple mode
  private promptEdited = signal(false);

  settings = computed(() => this.draft.behavior());

  languages = computed(() => {
    const { primaryLanguage, secondaryLanguage } = this.draft.basic();
    return [primaryLanguage, secondaryLanguage].filter(Boolean).join(' + ') || 'English + Hindi';
  });
  responseStyle = computed(() =>
    this.settings().rules['short'] ? 'Short & Natural' : 'Detailed & Thorough',
  );
  capabilities = computed(() =>
    this.rules.filter((r) => this.settings().rules[r.id]).map((r) => r.capability),
  );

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

  update(patch: Partial<BehaviorSettings>) {
    this.draft.behavior.update((b) => ({ ...b, ...patch }));
  }

  setRule(id: string, on: boolean) {
    this.draft.behavior.update((b) => ({ ...b, rules: { ...b.rules, [id]: on } }));
  }

  setMode(mode: 'simple' | 'advanced') {
    if (mode === 'advanced' && !this.promptEdited()) {
      this.draft.instructions.set(this.buildPrompt());
    }
    this.update({ mode });
  }

  editPrompt(value: string) {
    this.promptEdited.set(true);
    this.draft.instructions.set(value);
  }

  apply(s: (typeof SUGGESTIONS)[number]) {
    this.promptEdited.set(true);
    this.draft.instructions.update((t) => t.trimEnd() + s.text);
    this.applied.update((a) => [...a, s.label]);
  }

  improve() {
    this.improving.set(true);
    setTimeout(() => {
      const name = this.draft.agentName();
      this.promptEdited.set(true);
      this.draft.instructions.update((t) =>
        t.includes('Tone:')
          ? t
          : `${t.trimEnd()}\n\nTone:\n- Introduce yourself as ${name}\n- Keep answers under 3 sentences\n- Confirm details back to the caller before booking`,
      );
      this.improving.set(false);
    }, 700);
  }

  private buildPrompt() {
    const { industry, role } = this.draft.basic();
    const s = this.settings();
    const who = [industry, role].filter(Boolean).join(' ').toLowerCase() || 'sales assistant';
    const rules = this.rules.filter((r) => s.rules[r.id]).map((r) => `- ${r.label}`);
    return [
      `You are a ${s.tone.toLowerCase()}, ${s.personality.toLowerCase()} ${who}.`,
      '',
      'Responsibilities:',
      '- Qualify callers and understand what they need',
      '- Answer questions accurately',
      '- Move qualified leads to the next step',
      '',
      'Behavior Rules:',
      ...rules,
      `- Speak in ${this.languages()}`,
    ].join('\n');
  }

  back() {
    this.router.navigate(['/agents/create/basic']);
  }

  next() {
    if (this.settings().mode === 'simple' && !this.promptEdited()) {
      this.draft.instructions.set(this.buildPrompt());
    }
    this.draft.complete(1);
    this.router.navigate(['/agents/create/voice']);
  }
}
