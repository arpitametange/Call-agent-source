import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { Avatar } from '../../../../components/avatar/avatar';
import { ComplianceSettings } from '../../../../components/compliance-settings/compliance-settings';
import { DropdownChip } from '../../../../components/dropdown-chip/dropdown-chip';
import { Dropzone } from '../../../../components/dropzone/dropzone';
import { Icon } from '../../../../components/icon/icon';
import { DocIcon, UploadIllustration } from '../../../../components/illustrations/illustrations';
import { Modal } from '../../../../components/modal/modal';
import { Lead, TranscriptLine } from '../../../../core/models/models';
import { AgentDraftService } from '../../../../core/services/agent-draft.service';
import { AgentService, INDUSTRY_ICON } from '../../../../core/services/agent.service';
import { ToastService } from '../../../../core/services/toast.service';

type Phase = 'upload' | 'leads' | 'call' | 'report';

interface ImportedFile {
  name: string;
  records: number;
  fields: number;
}

@Component({
  selector: 'app-test-deploy-step',
  imports: [
    Avatar,
    ComplianceSettings,
    DropdownChip,
    Dropzone,
    Icon,
    DocIcon,
    UploadIllustration,
    Modal,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './test-deploy.html',
  styles: `
    .call-btn {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      border: 1px solid rgb(255 255 255 / 0.15);
      background: #3a3a48;
      color: #fff;
      transition: background 0.15s;
    }
    .call-btn:hover {
      background: #4a4a5a;
    }
    .msg-in {
      animation: msg-in 0.3s ease-out;
    }
    @keyframes msg-in {
      from {
        opacity: 0;
        transform: translateY(6px);
      }
    }
  `,
})
export class TestDeployStep implements OnDestroy {
  private draft = inject(AgentDraftService);
  private agents = inject(AgentService);
  protected toast = inject(ToastService);
  private router = inject(Router);

  private transcriptBox = viewChild<ElementRef<HTMLElement>>('transcriptBox');

  phase = signal<Phase>('upload');
  imported = signal<ImportedFile | null>(null);
  importError = signal('');

  leads = signal<Lead[]>(this.agents.getLeads());
  selected = signal<number[]>([]);
  leadSearch = signal('');
  locationFilter = signal('');
  locations = computed(() => [...new Set(this.leads().map((l) => l.location))]);
  visibleLeads = computed(() => {
    const q = this.leadSearch().toLowerCase();
    return this.leads().filter(
      (l) =>
        (!this.locationFilter() || l.location === this.locationFilter()) &&
        (!q || `${l.name} ${l.email} ${l.phone}`.toLowerCase().includes(q)),
    );
  });
  allSelected = computed(
    () =>
      this.visibleLeads().length > 0 &&
      this.visibleLeads().every((l) => this.selected().includes(l.id)),
  );

  callee = signal<Lead | null>(null);
  script = signal<TranscriptLine[]>([]);
  shown = signal(0);
  elapsed = signal(0);
  paused = signal(false);
  muted = signal(false);
  private ticker?: ReturnType<typeof setInterval>;

  quality = [
    { label: 'Greeting & rapport', value: 92 },
    { label: 'Objection handling', value: 78 },
    { label: 'Script adherence', value: 88 },
    { label: 'Natural language flow', value: 95 },
  ];
  trace = [
    { step: 'Start outbound call', at: '0.3s' },
    { step: 'Greeting node', at: '0:05' },
    { step: 'Ask budget → budget = 2 Cr', at: '0:29' },
    { step: 'IF/ELSE → Luxury branch (TRUE)', at: '0.1s' },
    { step: 'Luxury recommendation', at: '0:31' },
    { step: 'Book site visit', at: '0:47' },
  ];
  actions = [
    {
      title: 'CRM lead created',
      text: 'Salesforce · ID #LD-29341',
      icon: 'database',
      bg: '#fdecef',
      fg: '#e11d48',
    },
    {
      title: 'WhatsApp message sent',
      text: 'Brochure + property link',
      icon: 'whatsapp',
      bg: '#e8f8ee',
      fg: '#16a34a',
    },
    {
      title: 'Site visit booked',
      text: 'Saturday 10 AM · Balewadi Heights',
      icon: 'calendar',
      bg: '#eef2ff',
      fg: '#3b5bdb',
    },
    {
      title: 'Follow-up email queued',
      text: 'Scheduled for 6 PM today',
      icon: 'mail',
      bg: '#fff8e6',
      fg: '#d97706',
    },
  ];

  complianceOpen = signal(false);
  deploying = signal(false);

  duration = computed(() => {
    const s = this.elapsed();
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  });

  // --- upload ---

  async importFile(files: File[]) {
    const file = files[0];
    if (!/\.(csv|xlsx|xls|txt)$/i.test(file.name)) {
      this.importError.set('Please upload a CSV or Excel file with your contacts.');
      return;
    }
    this.importError.set('');
    let records = 48;
    let fields = 5;
    if (/\.(csv|txt)$/i.test(file.name)) {
      const rows = (await file.text()).split(/\r?\n/).filter((r) => r.trim());
      if (rows.length > 1) {
        records = rows.length - 1;
        fields = rows[0].split(',').length;
      }
    }
    this.imported.set({ name: file.name, records, fields });
  }

  useSample() {
    this.imported.set({ name: 'leads_baner_luxury.csv', records: 48, fields: 5 });
  }

  // --- leads ---

  toggleLead(id: number) {
    this.selected.update((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  toggleAll() {
    const ids = this.visibleLeads().map((l) => l.id);
    this.selected.set(
      this.allSelected()
        ? this.selected().filter((id) => !ids.includes(id))
        : [...new Set([...this.selected(), ...ids])],
    );
  }

  // --- live call ---

  startCall() {
    const lead = this.leads().find((l) => l.id === this.selected()[0]);
    if (!lead) return;
    this.callee.set(lead);
    this.script.set(this.agents.getTestTranscript(lead.name));
    this.shown.set(1);
    this.elapsed.set(0);
    this.paused.set(false);
    this.phase.set('call');
    this.runTicker();
  }

  private runTicker() {
    clearInterval(this.ticker);
    let beat = 0;
    this.ticker = setInterval(() => {
      if (this.paused()) return;
      this.elapsed.update((s) => s + 1);
      if (++beat % 3 === 0) this.revealNext();
    }, 1000);
  }

  revealNext() {
    if (this.shown() >= this.script().length) return;
    this.shown.update((n) => n + 1);
    queueMicrotask(() => {
      const box = this.transcriptBox()?.nativeElement;
      box?.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    });
  }

  endCall() {
    clearInterval(this.ticker);
    this.elapsed.update((s) => Math.max(s, 277));
    this.phase.set('report');
  }

  retest() {
    this.phase.set('leads');
  }

  // --- deploy ---

  deploy() {
    this.deploying.set(true);
    const basic = this.draft.basic();
    const look = INDUSTRY_ICON[basic.industry] ?? { icon: 'support', tone: 'purple' as const };
    setTimeout(() => {
      this.agents.add({
        name: this.draft.agentName(),
        description:
          basic.goal.trim() || `${basic.role} for ${basic.industry.toLowerCase()} calls.`,
        industry: basic.industry || 'General',
        role: basic.role || 'Agent',
        status: 'Deployed',
        calls: 0,
        icon: look.icon,
        tone: look.tone,
        createdBy: 'You',
        lastDeployed: 'just now',
        primaryLanguage: basic.primaryLanguage,
        secondaryLanguage: basic.secondaryLanguage,
        voice: this.draft.voice().id,
      });
      this.toast.show(
        'Agent Deployed Successfully',
        'Your agent is now active and available.',
        'success',
        5000,
      );
      // reset after leaving the wizard, otherwise the step guard bounces us back to step 1
      this.router.navigate(['/agents']).then(() => this.draft.reset());
    }, 600);
  }

  back() {
    const order: Phase[] = ['upload', 'leads', 'call', 'report'];
    const i = order.indexOf(this.phase());
    if (i === 0) this.router.navigate(['/agents/create/callflow']);
    else {
      if (this.phase() === 'call') clearInterval(this.ticker);
      this.phase.set(order[i - 1] === 'call' ? 'leads' : order[i - 1]);
    }
  }

  ngOnDestroy() {
    clearInterval(this.ticker);
  }
}
