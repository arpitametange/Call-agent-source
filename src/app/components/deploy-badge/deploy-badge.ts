import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AgentStatus } from '../../core/models/models';

@Component({
  selector: 'app-deploy-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex items-center gap-1.5 rounded border px-2 py-[3px] text-[8.5px] font-semibold tracking-[0.18em] uppercase"
      [class]="
        status() === 'Deployed'
          ? 'border-[#bbf7d0] bg-[#effdf4] text-[#15803d]'
          : 'border-[#d4d4d8] bg-[#ececee] text-[#3f3f46]'
      "
    >
      <span
        class="size-2 rounded-full"
        [class]="status() === 'Deployed' ? 'bg-[#22c55e]' : 'bg-[#52525b]'"
      ></span>
      {{ status() }}
    </span>
  `,
})
export class DeployBadge {
  readonly status = input.required<AgentStatus>();
}
