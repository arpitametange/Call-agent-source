import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { Icon } from '../icon/icon';
import { KebabMenu, MenuAction } from '../kebab-menu/kebab-menu';
import { Modal } from '../modal/modal';
import { Toggle } from '../toggle/toggle';
import { FlowNode, NODE_TYPES } from '../flow-canvas/flow-canvas';

type Config = Record<string, any>;

const TITLES: Record<string, string> = {
  greeting: 'Greetings',
  question: 'Ask Question Configuration',
  ai: 'AI Recommendation Configuration',
  ifelse: 'Condition Builder',
  record: 'Create Record Configuration',
};

const TABS: Record<string, string[]> = {
  greeting: ['General', 'AI behavior', 'Preview'],
  question: ['General', 'AI Settings'],
  ai: ['General', 'Data Sources', 'AI Behavior', 'Knowledge Base'],
  ifelse: ['General', 'Advanced Logic'],
  record: ['General', 'Post Actions'],
};

const DEFAULTS: Record<string, Config> = {
  greeting: {
    greetingType: 'ai',
    message: '',
    tone: 'Friendly',
    useName: true,
    mentionCompany: true,
  },
  question: {
    questions: [
      'What is your budget?',
      'Which location are you interested in?',
      'What type of property are you looking for?',
      'When are you planning to purchase?',
    ],
    rephrase: true,
    skipAnswered: true,
    retries: '2',
  },
  ai: {
    instructions: 'Recommend luxury apartments based on customer budget and location preferences.',
    sources: ['pricing_sheet.xlsx', 'property_brochure.pdf'],
    maxResults: '3',
    explain: true,
    kbFollowUps: true,
    confidence: '80%',
  },
  ifelse: {
    variable: 'Budget',
    operator: '>',
    value: '1Cr',
    trueLabel: 'Luxury Flow',
    falseLabel: 'Standard Flow',
    caseInsensitive: true,
    fallback: 'FALSE branch',
  },
  record: {
    recordType: 'Lead',
    crm: '',
    notifyTeam: true,
    confirmationEmail: false,
  },
  delay: { duration: '10 m' },
};

export const VARIABLES = [
  'Budget',
  'Location',
  'Property Type',
  'Purchase Timeline',
  'Intent Score',
];
export const OPERATORS = ['>', '<', '=', '≠', 'contains'];

@Component({
  selector: 'app-node-config',
  imports: [Icon, KebabMenu, Modal, Toggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './node-config.html',
})
export class NodeConfig {
  readonly node = input<FlowNode | null>(null);
  readonly save = output<FlowNode>();
  readonly close = output<void>();

  protected readonly variables = VARIABLES;
  protected readonly operators = OPERATORS;
  protected readonly dataSources = [
    'pricing_sheet.xlsx',
    'property_brochure.pdf',
    'amenities.docx',
    'faq.pdf',
  ];
  protected readonly questionActions: MenuAction[] = [
    { id: 'up', label: 'Move up' },
    { id: 'down', label: 'Move down' },
    { id: 'delete', label: 'Delete', danger: true },
  ];

  protected readonly aiHint = 'Optional: guide the AI, e.g. mention the new Baner project';
  protected readonly staticHint =
    'Write your message e.g. "Welcome to PrimeEstate. I\'m your AI property advisor"';

  protected readonly tab = signal('General');
  protected readonly name = signal('');
  protected readonly description = signal('');
  protected readonly config = signal<Config>({});
  protected readonly error = signal('');
  private dragIndex: number | null = null;

  protected readonly type = computed(() => this.node()?.type ?? '');
  protected readonly title = computed(() => {
    const type = this.type();
    return (
      TITLES[type] ?? `${NODE_TYPES.find((t) => t.type === type)?.label ?? 'Node'} Configuration`
    );
  });
  protected readonly tabs = computed(() => TABS[this.type()] ?? ['General']);
  protected readonly preview = computed(() => {
    const c = this.config();
    if (c['greetingType'] === 'static' && c['message']?.trim()) return c['message'];
    const name = c['useName'] ? 'Rahul' : 'there';
    const company = c['mentionCompany'] ? ' from PrimeEstate' : '';
    return c['tone'] === 'Formal'
      ? `Good afternoon ${name}, this is your AI property advisor${company}. May I take a moment of your time?`
      : `Hi ${name}! This is your AI property advisor${company}. Is this a good time to talk?`;
  });

  constructor() {
    // load the node's saved values every time a different node is opened
    effect(() => {
      const node = this.node();
      if (!node) return;
      this.tab.set('General');
      this.error.set('');
      this.name.set(node.title);
      this.description.set(node.subtitle === 'Configure this step' ? '' : node.subtitle);
      this.config.set(structuredClone({ ...(DEFAULTS[node.type] ?? {}), ...(node.config ?? {}) }));
    });
  }

  protected set(key: string, value: unknown) {
    this.config.update((c) => ({ ...c, [key]: value }));
  }

  protected toggleSource(file: string) {
    const list: string[] = this.config()['sources'] ?? [];
    this.set('sources', list.includes(file) ? list.filter((f) => f !== file) : [...list, file]);
  }

  // --- questions ---

  protected get questions(): string[] {
    return this.config()['questions'] ?? [];
  }

  protected addQuestion() {
    this.set('questions', [...this.questions, '']);
  }

  protected editQuestion(i: number, value: string) {
    this.set(
      'questions',
      this.questions.map((q, idx) => (idx === i ? value : q)),
    );
  }

  protected questionAction(i: number, action: string) {
    const list = [...this.questions];
    if (action === 'delete') list.splice(i, 1);
    if (action === 'up' && i > 0) [list[i - 1], list[i]] = [list[i], list[i - 1]];
    if (action === 'down' && i < list.length - 1) [list[i + 1], list[i]] = [list[i], list[i + 1]];
    this.set('questions', list);
  }

  protected onDragStart(i: number) {
    this.dragIndex = i;
  }

  protected onDrop(i: number) {
    if (this.dragIndex === null || this.dragIndex === i) return;
    const list = [...this.questions];
    const [moved] = list.splice(this.dragIndex, 1);
    list.splice(i, 0, moved);
    this.set('questions', list);
    this.dragIndex = null;
  }

  // --- save ---

  protected submit() {
    const node = this.node();
    if (!node) return;
    const c = this.config();

    if (node.type === 'greeting' && c['greetingType'] === 'static' && !c['message']?.trim()) {
      return this.fail('Write the greeting message for a static greeting.');
    }
    if (node.type === 'question' && !this.questions.some((q) => q.trim())) {
      return this.fail('Add at least one question.');
    }
    if (node.type === 'ifelse' && !String(c['value']).trim()) {
      return this.fail('Enter a value to compare against.');
    }
    if (node.type === 'record' && !c['crm']) {
      return this.fail('Select the CRM to create the record in.');
    }

    const config = { ...c };
    if (node.type === 'question') config['questions'] = this.questions.filter((q) => q.trim());

    this.save.emit({
      ...node,
      title: this.name().trim() || node.title,
      subtitle: DEFAULTS[node.type]
        ? this.summary(node.type, config)
        : this.description().trim() || node.subtitle,
      config,
    });
  }

  private fail(message: string) {
    this.tab.set('General');
    this.error.set(message);
  }

  private summary(type: string, c: Config): string {
    switch (type) {
      case 'greeting':
        return c['greetingType'] === 'ai'
          ? 'AI-generated personalized greeting'
          : 'Static greeting';
      case 'question':
        return `${c['questions'].length} qualification question${c['questions'].length === 1 ? '' : 's'}`;
      case 'ai':
        return c['sources']?.length ? `Matched from ${c['sources'][0]}` : 'AI recommendation';
      case 'ifelse':
        return `${c['variable']} ${c['operator']} ${c['value']}`;
      case 'record':
        return `${c['recordType']} in ${c['crm']}`;
      case 'delay':
        return `Wait ${c['duration']}`;
      default:
        return this.node()?.subtitle ?? '';
    }
  }
}
