import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ComplianceSettings } from '../../../components/compliance-settings/compliance-settings';
import { DeployBadge } from '../../../components/deploy-badge/deploy-badge';
import { DocIcon } from '../../../components/illustrations/illustrations';
import { FilterSelect } from '../../../components/filter-select/filter-select';
import { FlowCanvas, aiGeneratedFlow } from '../../../components/flow-canvas/flow-canvas';
import { FunnelChart } from '../../../components/funnel-chart/funnel-chart';
import { Icon } from '../../../components/icon/icon';
import { KebabMenu, MenuAction } from '../../../components/kebab-menu/kebab-menu';
import { LiveCallRow } from '../../../components/live-call-row/live-call-row';
import { Modal } from '../../../components/modal/modal';
import { ScoreRing } from '../../../components/score-ring/score-ring';
import { ToneIcon } from '../../../components/tone-icon/tone-icon';
import { TrendChart } from '../../../components/trend-chart/trend-chart';
import { Tone } from '../../../core/models/models';
import { AgentService } from '../../../core/services/agent.service';
import { DashboardService } from '../../../core/services/dashboard.service';
import { ToastService } from '../../../core/services/toast.service';

const TABS = [
  { id: 'overview', label: 'Overview', icon: 'grid' },
  { id: 'live', label: 'Live calls', icon: 'phone' },
  { id: 'history', label: 'Call history', icon: 'history' },
  { id: 'workflow', label: 'Workflow', icon: 'workflow' },
  { id: 'knowledge', label: 'Knowledge base', icon: 'book' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

@Component({
  selector: 'app-agent-detail',
  imports: [
    RouterLink,
    ComplianceSettings,
    DeployBadge,
    DocIcon,
    FilterSelect,
    FlowCanvas,
    FunnelChart,
    Icon,
    KebabMenu,
    LiveCallRow,
    Modal,
    ScoreRing,
    ToneIcon,
    TrendChart,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './agent-detail.html',
})
export class AgentDetail {
  private agentService = inject(AgentService);
  protected toast = inject(ToastService);
  private router = inject(Router);

  id = input.required<string>();

  agent = computed(() => this.agentService.agents().find((a) => a.id === this.id()));
  stats = this.agentService.getAnalytics();
  liveCalls = signal(inject(DashboardService).getLiveCalls());
  flow = aiGeneratedFlow();

  tabs = TABS;
  tab = signal('overview');
  trendRange = signal('Weekly');
  scoreOpen = signal(false);
  testOpen = signal(false);
  testNumber = signal('+91 ');

  // every component carries the same weight in the mock, so the impact is weight × score
  scoreRows = this.stats.scoreComponents.map((c, i) => {
    const score = [94, 94, 94, 94, 94, 94, 94, 99][i];
    return {
      ...c,
      tone: c.tone as Tone,
      weight: 25,
      score,
      impact: ((25 * score) / 100).toFixed(1),
    };
  });

  callHistory = [
    {
      name: 'Rahul Sharma',
      phone: '+91 98220 11223',
      date: '10 Dec 2026, 4:12 PM',
      duration: '4:37',
      outcome: 'Site visit booked',
      sentiment: 'Positive',
    },
    {
      name: 'Priya Desai',
      phone: '+91 99701 44120',
      date: '10 Dec 2026, 3:48 PM',
      duration: '2:05',
      outcome: 'Callback requested',
      sentiment: 'Neutral',
    },
    {
      name: 'Amit Kulkarni',
      phone: '+91 90110 88231',
      date: '10 Dec 2026, 2:30 PM',
      duration: '6:12',
      outcome: 'Escalated to sales',
      sentiment: 'Positive',
    },
    {
      name: 'Sneha Patil',
      phone: '+91 97655 21009',
      date: '10 Dec 2026, 1:02 PM',
      duration: '0:48',
      outcome: 'Not interested',
      sentiment: 'Negative',
    },
    {
      name: 'Vikram Joshi',
      phone: '+91 98500 67712',
      date: '09 Dec 2026, 6:20 PM',
      duration: '3:51',
      outcome: 'Brochure shared',
      sentiment: 'Positive',
    },
    {
      name: 'Neha Gupta',
      phone: '+91 93700 55418',
      date: '09 Dec 2026, 5:44 PM',
      duration: '1:16',
      outcome: 'No answer',
      sentiment: 'Neutral',
    },
  ];

  knowledgeFiles = [
    { name: 'property_brochure.pdf', size: '3.1 MB', updated: '2 days ago' },
    { name: 'pricing_sheet.xlsx', size: '0.6 MB', updated: '2 days ago' },
    { name: 'amenities.docx', size: '1.2 MB', updated: '5 days ago' },
    { name: 'faq.pdf', size: '2.4 MB', updated: '1 week ago' },
  ];

  menuActions = computed<MenuAction[]>(() => [
    { id: 'edit', label: 'Edit agent' },
    this.agent()?.status === 'Deployed'
      ? { id: 'draft', label: 'Move to drafts' }
      : { id: 'deploy', label: 'Deploy' },
    { id: 'delete', label: 'Delete', danger: true },
  ]);

  onMenu(action: string) {
    const agent = this.agent();
    if (!agent) return;

    if (action === 'edit') this.router.navigate(['/agents/create']);
    if (action === 'deploy') {
      this.agentService.setStatus(agent.id, 'Deployed');
      this.toast.show(
        'Agent Deployed Successfully',
        'Your agent is now active and available.',
        'success',
      );
    }
    if (action === 'draft') {
      this.agentService.setStatus(agent.id, 'Draft');
      this.toast.show('Moved to drafts');
    }
    if (action === 'delete') {
      this.agentService.remove(agent.id);
      this.toast.show(`${agent.name} deleted`);
      this.router.navigate(['/agents']);
    }
  }

  startTestCall() {
    this.testOpen.set(false);
    this.toast.show('Test call started', `Calling ${this.testNumber().trim()}…`);
  }

  endCall(id: number) {
    this.liveCalls.update((calls) => calls.filter((c) => c.id !== id));
  }

  sentimentClass(s: string) {
    if (s === 'Positive') return 'bg-[#dcfce7] text-[#15803d]';
    if (s === 'Negative') return 'bg-[#fee2e2] text-[#b91c1c]';
    return 'bg-surface text-[#52525b]';
  }
}
