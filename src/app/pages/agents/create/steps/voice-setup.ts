import { ChangeDetectionStrategy, Component, OnDestroy, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../../../../components/icon/icon';
import { VoiceAvatar } from '../../../../components/illustrations/illustrations';
import { WizardActions } from '../../../../components/wizard-actions/wizard-actions';
import { AgentDraftService } from '../../../../core/services/agent-draft.service';

const VOICES = [
  {
    id: 'satish',
    name: 'Satish 002',
    gender: 'Male',
    style: 'Professional & Warm',
    avatar: 0,
    sample: 'Hello, this is Satish from Premium Properties.',
  },
  {
    id: 'shreya',
    name: 'Shreya',
    gender: 'Female',
    style: 'Authoritative & Confident',
    avatar: 1,
    sample: 'Hi, I am Shreya. How can I help you today?',
  },
  {
    id: 'ankit',
    name: 'Ankit',
    gender: 'Male',
    style: 'Luxury & Sophisticated',
    avatar: 2,
    sample: 'Good evening, I am Ankit with an exclusive offer.',
  },
  {
    id: 'nisha',
    name: 'Nisha',
    gender: 'Female',
    style: 'Casual & Approachable',
    avatar: 3,
    sample: 'Hey there! Nisha here, got a minute?',
  },
];

@Component({
  selector: 'app-voice-setup-step',
  imports: [Icon, VoiceAvatar, WizardActions],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid gap-4 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_360px]">
      <section class="flex flex-col rounded-xl bg-white">
        <div class="border-b border-dashed border-line px-4 py-3 sm:px-5">
          <h2 class="wiz-title">Voice Selection</h2>
          <p class="wiz-sub">Pick the voice your callers will hear</p>
        </div>
        <div class="flex-1 p-4 sm:p-5">
          <h3 class="wiz-title">Voice Selection</h3>
          <div class="mt-3 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Voice">
            @for (v of voices; track v.id) {
              <div
                role="radio"
                tabindex="0"
                [attr.aria-checked]="draft.voice().id === v.id"
                (click)="select(v.id)"
                (keydown.enter)="select(v.id)"
                (keydown.space)="$event.preventDefault(); select(v.id)"
                class="flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition"
                [class]="
                  draft.voice().id === v.id
                    ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-200'
                    : 'border-line hover:border-brand-200'
                "
              >
                <app-voice-avatar [variant]="v.avatar" [size]="58" />
                <div class="min-w-0 flex-1">
                  <div class="text-[11px] font-medium tracking-wide text-ink uppercase">
                    {{ v.name }}
                  </div>
                  <div class="text-[10.5px] text-[#52525b]">{{ v.gender }}</div>
                  <div class="text-[10.5px] text-[#52525b]">{{ v.style }}</div>
                </div>
                <button
                  type="button"
                  class="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink transition hover:bg-ink hover:text-white"
                  [class]="playing() === v.id ? 'bg-ink text-white' : ''"
                  (click)="$event.stopPropagation(); preview(v)"
                  [attr.aria-label]="(playing() === v.id ? 'Stop ' : 'Play ') + v.name"
                >
                  <app-icon
                    [name]="playing() === v.id ? 'pause' : 'play'"
                    [size]="13"
                    [stroke]="2.2"
                  />
                </button>
              </div>
            }
          </div>
        </div>
        <app-wizard-actions class="px-4 pb-4 sm:px-5" (back)="back()" (next)="next()" />
      </section>

      <aside class="self-start rounded-xl bg-white">
        <div class="border-b border-dashed border-line px-4 py-3">
          <h2 class="wiz-title">Voice Controls</h2>
          <p class="wiz-sub">Fine-tune pace and expressiveness</p>
        </div>
        <div class="space-y-3 p-4">
          <div class="rounded-lg border border-line p-3">
            <div class="flex items-center justify-between">
              <label for="speed" class="text-[10.5px] text-ink">Speech Speed</label>
              <span class="rounded bg-[#e0e7ff] px-2 py-0.5 text-[10px] text-[#4338ca]"
                >{{ draft.voice().speed.toFixed(1) }}x</span
              >
            </div>
            <input
              id="speed"
              type="range"
              class="range mt-3"
              min="0.5"
              max="2"
              step="0.1"
              [value]="draft.voice().speed"
              [style.--pct.%]="((draft.voice().speed - 0.5) / 1.5) * 100"
              style="--fill: #6366f1"
              (input)="set('speed', +$any($event.target).value)"
            />
          </div>
          <div class="rounded-lg border border-line p-3">
            <div class="flex items-center justify-between">
              <label for="emotion" class="text-[10.5px] text-ink">Emotion Intensity</label>
              <span class="rounded bg-brand-100 px-2 py-0.5 text-[10px] text-brand-700"
                >{{ draft.voice().emotion }}%</span
              >
            </div>
            <input
              id="emotion"
              type="range"
              class="range mt-3"
              min="0"
              max="100"
              step="1"
              [value]="draft.voice().emotion"
              [style.--pct.%]="draft.voice().emotion"
              style="--fill: #6d28d9"
              (input)="set('emotion', +$any($event.target).value)"
            />
          </div>
        </div>
      </aside>
    </div>
  `,
})
export class VoiceSetupStep implements OnDestroy {
  protected draft = inject(AgentDraftService);
  private router = inject(Router);

  voices = VOICES;
  playing = signal<string | null>(null);

  select(id: string) {
    this.draft.voice.update((v) => ({ ...v, id }));
  }

  set(key: 'speed' | 'emotion', value: number) {
    this.draft.voice.update((v) => ({ ...v, [key]: value }));
  }

  // uses the browser's speech synthesis so the preview button actually does something
  preview(voice: (typeof VOICES)[number]) {
    const synth = window.speechSynthesis;
    if (this.playing() === voice.id) {
      synth?.cancel();
      this.playing.set(null);
      return;
    }
    this.select(voice.id);
    this.playing.set(voice.id);
    if (!synth) {
      setTimeout(() => this.playing.set(null), 1500);
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(voice.sample);
    utterance.rate = this.draft.voice().speed;
    utterance.pitch = voice.gender === 'Female' ? 1.2 : 0.9;
    utterance.onend = () => this.playing.set(null);
    synth.speak(utterance);
  }

  back() {
    this.router.navigate(['/agents/create/behavior']);
  }

  next() {
    this.draft.complete(2);
    this.router.navigate(['/agents/create/knowledge']);
  }

  ngOnDestroy() {
    window.speechSynthesis?.cancel();
  }
}
