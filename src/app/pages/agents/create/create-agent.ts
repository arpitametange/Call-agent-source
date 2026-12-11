import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { Stepper } from '../../../components/stepper/stepper';
import { AgentDraftService, STEPS } from '../../../core/services/agent-draft.service';

@Component({
  selector: 'app-create-agent',
  imports: [RouterOutlet, Stepper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="overflow-hidden rounded-xl border border-line bg-white">
      <app-stepper
        [steps]="steps"
        [current]="current()"
        [completed]="draft.completed()"
        (select)="goTo($event)"
      />
      <div class="min-h-[calc(100vh-190px)] bg-[#f4f4f5] p-3 sm:p-4">
        <router-outlet />
      </div>
    </div>
  `,
})
export class CreateAgent {
  protected draft = inject(AgentDraftService);
  private router = inject(Router);

  protected steps = STEPS;

  private url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected current = computed(() => {
    const segment = this.url().split('?')[0].split('/').pop();
    return Math.max(
      0,
      STEPS.findIndex((s) => s.path === segment),
    );
  });

  constructor() {
    // don't allow jumping past the furthest step the user has reached
    effect(() => {
      if (this.current() > this.draft.completed()) this.goTo(this.draft.completed());
    });
  }

  goTo(index: number) {
    this.router.navigate(['/agents/create', STEPS[index].path]);
  }
}
