import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { Dropzone } from '../../../../components/dropzone/dropzone';
import { Icon } from '../../../../components/icon/icon';
import { FolderIcon } from '../../../../components/illustrations/folder-icon';
import { DocIcon } from '../../../../components/illustrations/illustrations';
import { Modal } from '../../../../components/modal/modal';
import { SegmentedTabs } from '../../../../components/segmented-tabs/segmented-tabs';
import { WizardActions } from '../../../../components/wizard-actions/wizard-actions';
import { AgentDraftService } from '../../../../core/services/agent-draft.service';

const TRAINING_STEPS = [
  'Documents indexed',
  'FAQs extracted',
  'Building embeddings',
  'Training agent',
  'Validating KB',
];

const LIBRARY = {
  Collections: ['Real Estate', 'Recruitment/HR', 'Insurance', 'Banking & finance', 'Education'].map(
    (name) => ({ name, meta: '24 Documents', when: '2 days ago' }),
  ),
  Documents: [
    'Price Knowledge',
    'FAQ Collection',
    'Compliance & Legal',
    'Onboarding Doc',
    'Products Details',
  ].map((name) => ({ name, meta: '24 Documents', when: '2 days ago' })),
  Websites: [
    { name: 'acmehealthclinic.com', meta: '18 pages', when: '4 days ago' },
    { name: 'premiumproperties.in', meta: '42 pages', when: '1 week ago' },
    { name: 'help.callagent.ai', meta: '64 pages', when: '3 weeks ago' },
  ],
};
type LibraryTab = keyof typeof LIBRARY;

@Component({
  selector: 'app-knowledge-base-step',
  imports: [Dropzone, Icon, FolderIcon, DocIcon, Modal, SegmentedTabs, WizardActions],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './knowledge-base.html',
})
export class KnowledgeBaseStep implements OnInit, OnDestroy {
  protected draft = inject(AgentDraftService);
  private router = inject(Router);

  mode = signal('Files');
  website = signal('');
  fetching = signal(false);
  urlError = signal('');

  trainingSteps = TRAINING_STEPS;
  progress = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  pickerOpen = signal(false);
  libraryTabs = Object.keys(LIBRARY) as LibraryTab[];
  libraryTab = signal<string>('Collections');
  librarySearch = signal('');
  picked = signal<string[]>([]);
  libraryItems = computed(() => {
    const q = this.librarySearch().toLowerCase();
    return LIBRARY[this.libraryTab() as LibraryTab].filter((i) => i.name.toLowerCase().includes(q));
  });

  // everything picked from the library, shown as cards above the upload area
  linked = computed(() => {
    const all = Object.values(LIBRARY).flat();
    return this.draft
      .collections()
      .map((name) => all.find((i) => i.name === name) ?? { name, meta: '', when: '' });
  });

  hasSources = computed(
    () =>
      this.draft.files().length + this.draft.urls().length + this.draft.collections().length > 0,
  );

  ngOnInit() {
    this.startTraining(2);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }

  // walks the status list forward so the panel feels alive
  private startTraining(from = 0) {
    clearInterval(this.timer);
    this.progress.set(from);
    this.timer = setInterval(() => {
      if (this.progress() >= TRAINING_STEPS.length) return clearInterval(this.timer);
      this.progress.update((p) => p + 1);
    }, 1600);
  }

  stepState(i: number) {
    if (i < this.progress()) return 'done';
    return i === this.progress() ? 'active' : 'pending';
  }

  addFiles(files: File[]) {
    const added = files.map((f) => ({ name: f.name, size: formatSize(f.size) }));
    this.draft.files.update((list) => [
      ...list,
      ...added.filter((a) => !list.some((l) => l.name === a.name)),
    ]);
    this.startTraining();
  }

  removeFile(name: string) {
    this.draft.files.update((list) => list.filter((f) => f.name !== name));
  }

  fetchLinks() {
    const raw = this.website().trim();
    let url: URL;
    try {
      url = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
      if (!url.hostname.includes('.')) throw new Error();
    } catch {
      this.urlError.set('Enter a valid website URL');
      return;
    }
    this.urlError.set('');
    this.fetching.set(true);
    setTimeout(() => {
      const base = `${url.protocol}//${url.hostname}`;
      const found = ['/', '/about-us', '/services', '/book-appointment', '/faq'].map(
        (p) => base + p,
      );
      this.draft.urls.update((list) => [...new Set([...list, ...found])]);
      this.fetching.set(false);
      this.website.set('');
      this.startTraining();
    }, 800);
  }

  updateUrl(index: number, value: string) {
    this.draft.urls.update((list) => list.map((u, i) => (i === index ? value : u)));
  }

  removeUrl(index: number) {
    this.draft.urls.update((list) => list.filter((_, i) => i !== index));
  }

  openPicker() {
    this.picked.set([...this.draft.collections()]);
    this.pickerOpen.set(true);
  }

  togglePick(name: string) {
    this.picked.update((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]));
  }

  savePicked() {
    this.draft.collections.set(this.picked());
    this.pickerOpen.set(false);
    if (this.picked().length) this.startTraining();
  }

  unlink(name: string) {
    this.draft.collections.update((list) => list.filter((c) => c !== name));
  }

  back() {
    this.router.navigate(['/agents/create/voice']);
  }

  next() {
    this.draft.complete(3);
    this.router.navigate(['/agents/create/callflow']);
  }
}

function formatSize(bytes: number) {
  return bytes > 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
