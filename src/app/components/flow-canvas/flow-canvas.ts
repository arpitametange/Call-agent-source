import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Icon } from '../icon/icon';
import { NodeConfig } from '../node-config/node-config';

export interface FlowNodeType {
  type: string;
  label: string;
  icon: string;
  color: string;
  group: 'Conversation' | 'Logic' | 'Actions';
}

export interface FlowNode {
  id: number;
  type: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  config?: Record<string, any>;
}

export interface FlowEdge {
  from: number;
  to: number;
  label?: 'TRUE' | 'FALSE';
}

export const NODE_TYPES: FlowNodeType[] = [
  { type: 'greeting', label: 'Greeting', icon: 'message', color: '#2563eb', group: 'Conversation' },
  {
    type: 'question',
    label: 'Ask Question',
    icon: 'question',
    color: '#db2777',
    group: 'Conversation',
  },
  {
    type: 'ai',
    label: 'AI Recommendation',
    icon: 'star4',
    color: '#7c3aed',
    group: 'Conversation',
  },
  {
    type: 'confirm',
    label: 'Confirmation',
    icon: 'check-circle',
    color: '#0d9488',
    group: 'Conversation',
  },
  { type: 'end', label: 'End Call', icon: 'phone-off', color: '#475569', group: 'Conversation' },
  { type: 'ifelse', label: 'IF / ELSE', icon: 'branch', color: '#f97316', group: 'Logic' },
  { type: 'delay', label: 'Delay', icon: 'clock', color: '#2563eb', group: 'Logic' },
  { type: 'record', label: 'Create Records', icon: 'record', color: '#7c3aed', group: 'Actions' },
  { type: 'book', label: 'Book Appointment', icon: 'calendar', color: '#e11d48', group: 'Actions' },
  {
    type: 'whatsapp',
    label: 'Send WhatsApp',
    icon: 'whatsapp',
    color: '#16a34a',
    group: 'Actions',
  },
];

const HEADERS: Record<string, string> = { greeting: 'Greetings', ifelse: 'IF/Else' };

export function aiGeneratedFlow(): { nodes: FlowNode[]; edges: FlowEdge[] } {
  return {
    nodes: [
      {
        id: 1,
        type: 'greeting',
        title: 'Greeting',
        subtitle: 'AI-generated personalized greeting',
        x: 340,
        y: 24,
      },
      {
        id: 2,
        type: 'question',
        title: 'Lead Qualification',
        subtitle: '4 qualification questions',
        x: 340,
        y: 160,
      },
      { id: 3, type: 'ifelse', title: 'Budget Check', subtitle: 'Budget > 1Cr', x: 340, y: 296 },
      {
        id: 4,
        type: 'ai',
        title: 'Luxury Property',
        subtitle: 'Matched from pricing_sheet.xlsx',
        x: 110,
        y: 456,
      },
      {
        id: 5,
        type: 'ai',
        title: 'Standard Property',
        subtitle: 'Affordable segment matches',
        x: 570,
        y: 456,
      },
      {
        id: 6,
        type: 'book',
        title: 'Site Visit',
        subtitle: 'Books visit on agent calendar',
        x: 340,
        y: 600,
      },
      {
        id: 7,
        type: 'whatsapp',
        title: 'Send Brochure',
        subtitle: 'Brochure + property link',
        x: 340,
        y: 736,
      },
      { id: 8, type: 'end', title: 'End Call', subtitle: 'Polite close & summary', x: 340, y: 872 },
    ],
    edges: [
      { from: 1, to: 2 },
      { from: 2, to: 3 },
      { from: 3, to: 4, label: 'TRUE' },
      { from: 3, to: 5, label: 'FALSE' },
      { from: 4, to: 6 },
      { from: 5, to: 6 },
      { from: 6, to: 7 },
      { from: 7, to: 8 },
    ],
  };
}

@Component({
  selector: 'app-flow-canvas',
  imports: [Icon, NodeConfig],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './flow-canvas.html',
  styles: `
    .dots {
      background-image: radial-gradient(#d4d4d8 1px, transparent 1px);
      background-size: 16px 16px;
    }
  `,
})
export class FlowCanvas {
  readonly readonly = input(false);
  readonly initialNodes = input<FlowNode[]>([]);
  readonly initialEdges = input<FlowEdge[]>([]);
  readonly height = input(520);
  readonly flowChange = output<{ nodes: FlowNode[]; edges: FlowEdge[] }>();

  private readonly viewport = viewChild<ElementRef<HTMLElement>>('viewport');
  protected readonly NW = 200;
  protected readonly NH = 100;
  protected readonly W = 920;
  protected readonly types = NODE_TYPES;
  protected readonly groups = ['Conversation', 'Logic', 'Actions'] as const;

  protected readonly nodes = signal<FlowNode[]>([]);
  protected readonly edges = signal<FlowEdge[]>([]);
  protected readonly selected = signal<number | null>(null);
  protected readonly zoom = signal(0.8);
  protected readonly query = signal('');
  protected readonly editing = signal<FlowNode | null>(null);
  private drag: {
    id: number;
    dx: number;
    dy: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null = null;

  protected readonly canvasH = computed(() =>
    Math.max(...this.nodes().map((n) => n.y + this.NH + 60), 600),
  );
  protected readonly filteredTypes = computed(() => {
    const q = this.query().toLowerCase();
    return this.types.filter((t) => t.label.toLowerCase().includes(q));
  });

  protected readonly paths = computed(() => {
    const byId = new Map(this.nodes().map((n) => [n.id, n]));
    return this.edges().flatMap((e) => {
      const a = byId.get(e.from);
      const b = byId.get(e.to);
      if (!a || !b) return [];
      const sx = a.x + this.NW / 2,
        sy = a.y + this.NH;
      const ex = b.x + this.NW / 2,
        ey = b.y;
      const my = sy + (ey - sy) / 2;
      return [
        {
          key: `${e.from}-${e.to}`,
          d: `M${sx},${sy} V${my} H${ex} V${ey}`,
          label: e.label,
          lx: sx + (ex - sx) * 0.55,
          ly: my,
          sx,
          sy,
          ex,
          ey,
        },
      ];
    });
  });

  ngOnInit(): void {
    this.nodes.set(structuredClone(this.initialNodes()));
    this.edges.set(structuredClone(this.initialEdges()));
  }

  protected meta(type: string): FlowNodeType {
    return this.types.find((t) => t.type === type) ?? this.types[0];
  }
  protected header(type: string): string {
    return HEADERS[type] ?? this.meta(type).label;
  }
  protected byGroup(g: string): FlowNodeType[] {
    return this.filteredTypes().filter((t) => t.group === g);
  }

  protected setZoom(z: number): void {
    this.zoom.set(Math.min(1.5, Math.max(0.4, +z.toFixed(2))));
  }
  protected fit(): void {
    const el = this.viewport()?.nativeElement;
    if (!el) return;
    this.setZoom(Math.min((el.clientWidth - 24) / this.W, (el.clientHeight - 24) / this.canvasH()));
  }

  protected addNode(t: FlowNodeType): void {
    if (this.readonly()) return;
    const nodes = this.nodes();
    const from =
      nodes.find((n) => n.id === this.selected()) ?? [...nodes].sort((a, b) => b.y - a.y)[0];
    const id = Math.max(0, ...nodes.map((n) => n.id)) + 1;
    const node: FlowNode = {
      id,
      type: t.type,
      title: t.label,
      subtitle: 'Configure this step',
      x: from ? from.x : 340,
      y: from ? from.y + 136 : 24,
    };
    // push the new node down until it doesn't sit on top of another one
    while (
      nodes.some((n) => Math.abs(n.x - node.x) < this.NW && Math.abs(n.y - node.y) < this.NH + 30)
    ) {
      node.y += 136;
    }
    this.nodes.update((l) => [...l, node]);
    if (from) this.edges.update((l) => [...l, { from: from.id, to: id }]);
    this.selected.set(id);
    this.emitChange();
    this.openConfig(id);
  }

  protected removeSelected(): void {
    const id = this.selected();
    if (id == null || this.readonly()) return;
    const inc = this.edges()
      .filter((e) => e.to === id)
      .map((e) => e.from);
    const out = this.edges()
      .filter((e) => e.from === id)
      .map((e) => e.to);
    // Re-link parents to children so the flow stays connected
    const relinked = inc.flatMap((f) => out.map((t) => ({ from: f, to: t })));
    this.edges.update((l) => [...l.filter((e) => e.from !== id && e.to !== id), ...relinked]);
    this.nodes.update((l) => l.filter((n) => n.id !== id));
    this.selected.set(null);
    this.emitChange();
  }

  protected startDrag(e: PointerEvent, n: FlowNode): void {
    this.selected.set(n.id);
    if (this.readonly()) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    this.drag = {
      id: n.id,
      dx: e.clientX / this.zoom() - n.x,
      dy: e.clientY / this.zoom() - n.y,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  }
  protected moveDrag(e: PointerEvent): void {
    if (!this.drag) return;
    const { id, dx, dy, startX, startY } = this.drag;
    if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 4) this.drag.moved = true;
    if (!this.drag.moved) return;
    const x = Math.max(0, Math.min(this.W - this.NW, e.clientX / this.zoom() - dx));
    const y = Math.max(0, e.clientY / this.zoom() - dy);
    this.nodes.update((l) => l.map((n) => (n.id === id ? { ...n, x, y } : n)));
  }
  protected endDrag(): void {
    const drag = this.drag;
    this.drag = null;
    if (!drag) return;
    // a click without movement opens the node settings
    if (!drag.moved) this.openConfig(drag.id);
    else this.emitChange();
  }

  protected openConfig(id: number): void {
    if (this.readonly()) return;
    this.editing.set(this.nodes().find((n) => n.id === id) ?? null);
  }

  protected saveConfig(updated: FlowNode): void {
    this.nodes.update((l) => l.map((n) => (n.id === updated.id ? updated : n)));
    this.editing.set(null);
    this.emitChange();
  }

  private emitChange(): void {
    this.flowChange.emit({ nodes: this.nodes(), edges: this.edges() });
  }
}
