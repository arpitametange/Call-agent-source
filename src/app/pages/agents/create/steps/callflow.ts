import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FlowCanvas, aiGeneratedFlow } from '../../../../components/flow-canvas/flow-canvas';
import {
  AiChatIllustration,
  DbIllustration,
  PuzzleIllustration,
} from '../../../../components/illustrations/illustrations';
import { Icon } from '../../../../components/icon/icon';
import { WizardActions } from '../../../../components/wizard-actions/wizard-actions';
import { AgentDraftService } from '../../../../core/services/agent-draft.service';

@Component({
  selector: 'app-callflow-step',
  imports: [
    FlowCanvas,
    AiChatIllustration,
    DbIllustration,
    PuzzleIllustration,
    Icon,
    WizardActions,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (draft.flow(); as flow) {
      <section class="rounded-xl bg-white p-3">
        <div class="mb-2 flex items-center justify-between px-1">
          <span class="text-[10.5px] text-[#52525b]"
            >Click a node to configure it · drag to rearrange · pick from the library to add a
            step</span
          >
          <button
            type="button"
            class="text-[10.5px] text-brand-600 hover:underline"
            (click)="draft.flow.set(null)"
          >
            Start over
          </button>
        </div>
        <app-flow-canvas
          [initialNodes]="flow.nodes"
          [initialEdges]="flow.edges"
          [height]="480"
          (flowChange)="draft.flow.set($event)"
        />
        <app-wizard-actions
          class="mt-3 border-t border-line pt-3"
          nextLabel="Test Agent"
          (back)="back()"
          (next)="next()"
        />
      </section>
    } @else {
      <section class="flex min-h-[520px] flex-col rounded-xl bg-white">
        <div class="border-b border-dashed border-line px-4 py-3 sm:px-5">
          <h2 class="wiz-title">Generate AI Sales Workflow</h2>
          <p class="wiz-sub">
            Our AI analyzes your business goals and uploaded documents to auto-build the call logic
          </p>
        </div>

        <div class="flex flex-1 flex-col items-center justify-center gap-5 p-4 sm:p-8">
          @if (generating()) {
            <div class="flex flex-col items-center gap-3 py-10 text-center">
              <span
                class="size-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600"
              ></span>
              <p class="text-[12px] text-ink">
                Analyzing {{ sources().length }} sources and building your workflow…
              </p>
            </div>
          } @else {
            <div class="grid w-full max-w-[480px] gap-4 sm:grid-cols-2">
              <div
                class="relative flex flex-col items-center rounded-xl border border-brand-300 bg-white p-5 text-center shadow-[0_0_0_3px_rgba(167,116,255,.12)]"
              >
                <span
                  class="absolute -top-px -right-px flex items-center gap-1 rounded-tr-xl rounded-bl-md bg-brand-600 px-2 py-0.5 text-[8.5px] font-medium text-white"
                >
                  <app-icon name="star4" [size]="9" /> AI Recommended
                </span>
                <app-ai-chat-illustration class="h-12" />
                <h3 class="mt-2 text-[12px] font-semibold text-ink">Generate with AI</h3>
                <p class="mt-1 text-[10.5px] leading-snug text-[#52525b]">
                  Analyzes your documents and auto-builds an optimized workflow in seconds.
                </p>
                <button
                  type="button"
                  class="btn-dark mt-4 !py-1.5 !text-[10.5px]"
                  (click)="generate()"
                >
                  Generate workflow
                </button>
              </div>
              <div
                class="flex flex-col items-center rounded-xl border border-line bg-white p-5 text-center"
              >
                <app-puzzle-illustration class="h-12" />
                <h3 class="mt-2 text-[12px] font-semibold text-ink">Start from Scratch</h3>
                <p class="mt-1 text-[10.5px] leading-snug text-[#52525b]">
                  Open an empty canvas and build your workflow block by block.
                </p>
                <button
                  type="button"
                  class="btn-outline mt-4 !py-1.5 !text-[10.5px]"
                  (click)="startBlank()"
                >
                  Start Building
                </button>
              </div>
            </div>

            <div
              class="flex w-full max-w-[480px] items-center gap-3 rounded-lg bg-[#f4f4f5] px-3 py-2.5"
            >
              <app-db-illustration class="h-9 w-9 shrink-0" />
              <div class="min-w-0">
                <div class="text-[11px] font-medium text-ink">
                  {{ sources().length ? 'Knowledge base ready' : 'No knowledge added yet' }}
                </div>
                <div class="truncate text-[10px] text-[#52525b]">
                  {{ sources().join(' · ') || 'Go back to add documents for better results' }}
                </div>
              </div>
            </div>
          }
        </div>
      </section>
    }
  `,
})
export class CallflowStep {
  protected draft = inject(AgentDraftService);
  private router = inject(Router);

  generating = signal(false);
  sources = computed(() => [
    ...this.draft.files().map((f) => f.name.toLowerCase()),
    ...this.draft.urls().map((u) => u.replace(/^https?:\/\//, '')),
    ...this.draft.collections(),
  ]);

  generate() {
    this.generating.set(true);
    setTimeout(() => {
      this.draft.flow.set(aiGeneratedFlow());
      this.generating.set(false);
    }, 1400);
  }

  startBlank() {
    this.draft.flow.set({
      nodes: [
        {
          id: 1,
          type: 'greeting',
          title: 'Greeting',
          subtitle: 'Opening line for the call',
          x: 340,
          y: 24,
        },
      ],
      edges: [],
    });
  }

  back() {
    this.router.navigate(['/agents/create/knowledge']);
  }

  next() {
    this.draft.complete(4);
    this.router.navigate(['/agents/create/test']);
  }
}
