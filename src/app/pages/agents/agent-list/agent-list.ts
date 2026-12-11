import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AgentCard } from '../../../components/agent-card/agent-card';
import { DeployBadge } from '../../../components/deploy-badge/deploy-badge';
import { DropdownChip } from '../../../components/dropdown-chip/dropdown-chip';
import { Icon } from '../../../components/icon/icon';
import { SegmentedTabs } from '../../../components/segmented-tabs/segmented-tabs';
import { ToneIcon } from '../../../components/tone-icon/tone-icon';
import { Agent } from '../../../core/models/models';
import { AgentService } from '../../../core/services/agent.service';
import { ToastService } from '../../../core/services/toast.service';

type SortKey = 'Recent' | 'Name' | 'Most calls';

@Component({
  selector: 'app-agent-list',
  imports: [RouterLink, AgentCard, DeployBadge, DropdownChip, Icon, SegmentedTabs, ToneIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './agent-list.html',
})
export class AgentList {
  private agentService = inject(AgentService);
  private toast = inject(ToastService);
  private router = inject(Router);

  tab = signal('All');
  search = signal('');
  industry = signal('');
  agentType = signal('');
  status = signal('');
  sort = signal<string>('Recent');
  view = signal<'grid' | 'list'>('grid');

  industries = computed(() => unique(this.agentService.agents().map((a) => a.industry)));
  agentTypes = computed(() => unique(this.agentService.agents().map((a) => a.role)));
  sortOptions: SortKey[] = ['Recent', 'Name', 'Most calls'];

  agents = computed(() => {
    const q = this.search().trim().toLowerCase();
    let list = this.agentService.agents().filter((a) => {
      if (this.tab() === 'Drafts' && a.status !== 'Draft') return false;
      if (this.industry() && a.industry !== this.industry()) return false;
      if (this.agentType() && a.role !== this.agentType()) return false;
      if (this.status() && a.status !== this.status()) return false;
      return !q || `${a.name} ${a.description} ${a.industry} ${a.role}`.toLowerCase().includes(q);
    });

    if (this.sort() === 'Name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (this.sort() === 'Most calls') list = [...list].sort((a, b) => b.calls - a.calls);
    return list;
  });

  draftCount = computed(
    () => this.agentService.agents().filter((a) => a.status === 'Draft').length,
  );
  hasFilters = computed(
    () => !!(this.search() || this.industry() || this.agentType() || this.status()),
  );

  clearFilters() {
    this.search.set('');
    this.industry.set('');
    this.agentType.set('');
    this.status.set('');
  }

  onCardAction({ id, agent }: { id: string; agent: Agent }) {
    switch (id) {
      case 'view':
        this.router.navigate(['/agents', agent.id]);
        break;
      case 'deploy':
        this.agentService.setStatus(agent.id, 'Deployed');
        this.toast.show(
          'Agent Deployed Successfully',
          'Your agent is now active and available.',
          'success',
        );
        break;
      case 'undeploy':
        this.agentService.setStatus(agent.id, 'Draft');
        this.toast.show(`${agent.name} moved to drafts`);
        break;
      case 'delete':
        this.agentService.remove(agent.id);
        this.toast.show(`${agent.name} deleted`);
        break;
    }
  }
}

function unique(values: string[]) {
  return [...new Set(values)].sort();
}
