import { Injectable, computed, signal } from '@angular/core';
import { FlowEdge, FlowNode } from '../../components/flow-canvas/flow-canvas';

export interface BasicSetup {
  name: string;
  industry: string;
  role: string;
  primaryLanguage: string;
  secondaryLanguage: string;
  goal: string;
}

export interface KnowledgeFile {
  name: string;
  size: string;
}

const DEFAULT_INSTRUCTIONS = `You are a professional real estate sales assistant.

Responsibilities:
- Qualify property buyers
- Use KB for customer questions
- Handle objections naturally

Behavior Rules:
- Speak professionally
- Use English + Hindi
- Resume workflow after interruptions`;

export interface BehaviorSettings {
  mode: 'simple' | 'advanced';
  tone: string;
  personality: string;
  rules: Record<string, boolean>;
}

export const HANDLING_RULES = [
  { id: 'kb', label: 'Use Knowledge Base for customer questions', capability: 'KB Answers' },
  { id: 'resume', label: 'Resume workflow automatically after interruptions', capability: 'Workflow Resume' },
  { id: 'escalate', label: 'Transfer angry customers to human agents', capability: 'Human Escalation' },
  { id: 'short', label: 'Keep responses short and natural', capability: 'Short Replies' },
  { id: 'objections', label: 'Handle objections naturally', capability: 'Objection Handling' },
  { id: 'oneQuestion', label: 'Ask one question at a time', capability: 'Smart Follow-Ups' },
];

export const STEPS = [
  { path: 'basic', title: 'Basic Set Up', subtitle: 'Agent Basics' },
  { path: 'behavior', title: 'Define Behavior', subtitle: 'Agent Personality' },
  { path: 'voice', title: 'Voice Setup', subtitle: 'Voice Settings' },
  { path: 'knowledge', title: 'Knowledge Base', subtitle: 'Knowledge Training' },
  { path: 'callflow', title: 'Callflow', subtitle: 'Call Logic' },
  { path: 'test', title: 'Test & Deploy', subtitle: 'Go Live' },
];

// Holds the create-agent form while the user moves between steps.
@Injectable({ providedIn: 'root' })
export class AgentDraftService {
  readonly basic = signal<BasicSetup>({
    name: '',
    industry: '',
    role: '',
    primaryLanguage: '',
    secondaryLanguage: '',
    goal: '',
  });
  readonly instructions = signal(DEFAULT_INSTRUCTIONS);
  readonly behavior = signal<BehaviorSettings>(defaultBehavior());
  readonly voice = signal({ id: 'satish', speed: 1, emotion: 68 });
  readonly files = signal<KnowledgeFile[]>([
    { name: 'Faq.Pdf', size: '2.4 MB' },
    { name: 'Product_catalog.Docx', size: '1.8 MB' },
    { name: 'Pricing_sheet.Xlsx', size: '0.6 MB' },
  ]);
  readonly urls = signal<string[]>([]);
  readonly collections = signal<string[]>([]);
  readonly flow = signal<{ nodes: FlowNode[]; edges: FlowEdge[] } | null>(null);

  readonly completed = signal(0);
  readonly agentName = computed(() => this.basic().name.trim() || 'New Agent');

  complete(step: number): void {
    this.completed.update((c) => Math.max(c, step + 1));
  }

  reset(): void {
    this.basic.set({
      name: '',
      industry: '',
      role: '',
      primaryLanguage: '',
      secondaryLanguage: '',
      goal: '',
    });
    this.instructions.set(DEFAULT_INSTRUCTIONS);
    this.behavior.set(defaultBehavior());
    this.voice.set({ id: 'satish', speed: 1, emotion: 68 });
    this.urls.set([]);
    this.collections.set([]);
    this.flow.set(null);
    this.completed.set(0);
  }
}

function defaultBehavior(): BehaviorSettings {
  return {
    mode: 'simple',
    tone: 'Professional',
    personality: 'Conversational',
    rules: Object.fromEntries(HANDLING_RULES.map((r) => [r.id, true])),
  };
}
