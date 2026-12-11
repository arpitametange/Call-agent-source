import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Toggle } from '../toggle/toggle';
import { ChipInput } from '../chip-input/chip-input';

@Component({
  selector: 'app-compliance-settings',
  imports: [Toggle, ChipInput],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <h3 class="text-[12px] font-medium text-ink">Conversation Compliance</h3>
    <div class="mt-2 space-y-2.5">
      <div class="flex items-center justify-between gap-3 rounded-lg border border-line p-3">
        <div>
          <div class="text-[12px] font-medium text-ink">AI Disclosure</div>
          <div class="text-[10.5px] text-[#52525b]">
            Announce AI identity at the start of every call
          </div>
        </div>
        <app-toggle [(checked)]="disclosure" label="AI Disclosure" />
      </div>

      <div class="rounded-lg border border-line p-3">
        <div class="text-[12px] font-medium text-ink">Recording Disclosure Script</div>
        <div class="text-[10.5px] text-[#52525b]">
          Script read to customers before recording begins...
        </div>
        <textarea
          rows="2"
          class="mt-2 w-full resize-none rounded-md bg-surface px-3 py-2 text-[11px] text-ink outline-none focus:ring-1 focus:ring-brand-300"
          [value]="script()"
          (input)="script.set($any($event.target).value)"
          aria-label="Recording disclosure script"
        ></textarea>
      </div>

      <div class="rounded-lg border border-line p-3">
        <div class="flex items-center justify-between gap-3">
          <div>
            <div class="text-[12px] font-medium text-ink">Restricted Topics</div>
            <div class="text-[10.5px] text-[#52525b]">Topics the agent must not engage with</div>
          </div>
          <app-toggle [(checked)]="topicsOn" label="Restricted topics" />
        </div>
        @if (topicsOn()) {
          <div class="mt-2.5"><app-chip-input [(chips)]="topics" addLabel="Add topic" /></div>
        }
      </div>

      <div class="rounded-lg border border-line p-3">
        <div class="text-[12px] font-medium text-ink">Restricted Phrases</div>
        <div class="text-[10.5px] text-[#52525b]">Exact phrases blocked from agent responses</div>
        <div class="mt-2.5"><app-chip-input [(chips)]="phrases" addLabel="Add phrase" /></div>
      </div>
    </div>
  `,
})
export class ComplianceSettings {
  readonly disclosure = signal(true);
  readonly topicsOn = signal(true);
  readonly script = signal(
    'This call may be recorded for quality and compliance purposes. By continuing, you consent to recording.',
  );
  readonly topics = signal(['Politics', 'Religion', 'Competitor pricing']);
  readonly phrases = signal(['Guaranteed returns', 'No risk']);
}
