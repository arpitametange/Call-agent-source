import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon/icon';
import { ToneIcon } from '../tone-icon/tone-icon';
import { KebabMenu, MenuAction } from '../kebab-menu/kebab-menu';
import { DeployBadge } from '../deploy-badge/deploy-badge';
import { Agent } from '../../core/models/models';

@Component({
  selector: 'app-agent-card',
  imports: [RouterLink, Icon, ToneIcon, KebabMenu, DeployBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <article
      class="flex h-full flex-col rounded-xl border border-line bg-white p-4 transition hover:border-brand-200 hover:shadow-[0_6px_20px_-8px_rgba(109,40,217,.18)]"
    >
      <div class="flex items-start justify-between">
        <app-tone-icon [icon]="agent().icon" [tone]="agent().tone" [size]="34" />
        <app-kebab-menu
          [actions]="actions(agent())"
          (action)="action.emit({ id: $event, agent: agent() })"
        />
      </div>

      <a
        [routerLink]="['/agents', agent().id]"
        class="mt-4 text-[13px] font-medium text-ink hover:text-brand-700"
        >{{ agent().name }}</a
      >
      <p class="mt-1 line-clamp-2 min-h-[30px] text-[10.5px] leading-[15px] text-[#52525b]">
        {{ agent().description }}
      </p>

      <div class="mt-3 flex flex-wrap gap-1.5">
        <span
          class="rounded bg-[#f1f0f7] px-2.5 py-1 text-[8.5px] font-medium tracking-wide text-[#3f3f46] uppercase"
          >{{ agent().industry }}</span
        >
        <span
          class="rounded bg-[#efe9fc] px-2.5 py-1 text-[8.5px] font-medium tracking-wide text-[#3f3f46] uppercase"
          >{{ agent().role }}</span
        >
      </div>

      <div class="mt-auto flex items-center justify-between border-t border-line pt-3 mt-5">
        <span class="flex items-center gap-1.5 text-[11px] text-ink">
          <app-icon name="phone" [size]="13" [stroke]="2" />{{ agent().calls.toLocaleString() }}
        </span>
        <app-deploy-badge [status]="agent().status" />
      </div>
    </article>
  `,
})
export class AgentCard {
  readonly agent = input.required<Agent>();
  readonly action = output<{ id: string; agent: Agent }>();

  protected actions(a: Agent): MenuAction[] {
    return [
      { id: 'view', label: 'View details' },
      a.status === 'Deployed'
        ? { id: 'undeploy', label: 'Move to drafts' }
        : { id: 'deploy', label: 'Deploy' },
      { id: 'delete', label: 'Delete', danger: true },
    ];
  }
}
