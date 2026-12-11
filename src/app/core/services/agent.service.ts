import { Injectable, signal } from '@angular/core';
import { Agent, Lead, TranscriptLine } from '../models/models';

const SEED: Agent[] = [
  {
    id: 'real-estate-sales-agent',
    name: 'Real Estate Sales Agent',
    description:
      'Handles buyer qualification & property visit scheduling through AI voice conversations.',
    industry: 'Real Estate',
    role: 'Sale Agent',
    status: 'Deployed',
    calls: 1234,
    icon: 'building2',
    tone: 'orange',
    createdBy: 'Sales Team',
    lastDeployed: '2h ago',
  },
  {
    id: 'executive-recruiter',
    name: 'Executive Recruiter',
    description: 'Screen candidates and automates recruiter interview scheduling',
    industry: 'Recruitment',
    role: 'Recruitment Assistant',
    status: 'Draft',
    calls: 2430,
    icon: 'recruiter',
    tone: 'blue',
    createdBy: 'HR Team',
    lastDeployed: '—',
  },
  {
    id: 'medicare-assistant',
    name: 'MediCare Assistant',
    description: 'Handles patient appointment booking and insurance verification',
    industry: 'Healthcare',
    role: 'Healthcare Support',
    status: 'Deployed',
    calls: 842,
    icon: 'stethoscope',
    tone: 'teal',
    createdBy: 'Ops Team',
    lastDeployed: '1d ago',
  },
  {
    id: 'support-sync-ai',
    name: 'Support Sync Ai',
    description: 'Handles inbound customer queries and support ticket automation',
    industry: 'Real Estate',
    role: 'Support Agent',
    status: 'Draft',
    calls: 2104,
    icon: 'support',
    tone: 'blue',
    createdBy: 'Support Team',
    lastDeployed: '—',
  },
  {
    id: 'finassit-voice',
    name: 'FinAssit Voice',
    description: 'Automates loan qualification and financial consultation calls',
    industry: 'Finance',
    role: 'Finance Consultant',
    status: 'Deployed',
    calls: 3842,
    icon: 'bank',
    tone: 'purple',
    createdBy: 'Finance Team',
    lastDeployed: '3d ago',
  },
  {
    id: 'educonnect-ai',
    name: 'EduConnect Ai',
    description: 'Manage student admission inquiries and conseling workflows',
    industry: 'Education',
    role: 'Admissions Counselor',
    status: 'Deployed',
    calls: 624,
    icon: 'graduation',
    tone: 'sky',
    createdBy: 'Admissions',
    lastDeployed: '5h ago',
  },
  {
    id: 'travelmate-ai',
    name: 'TravelMate AI',
    description: 'Handles holiday package recommendations and booking assistance',
    industry: 'Travel',
    role: 'Travel Booking Agent',
    status: 'Draft',
    calls: 1920,
    icon: 'plane',
    tone: 'red',
    createdBy: 'Travel Desk',
    lastDeployed: '—',
  },
  {
    id: 'autosales-ai',
    name: 'AutoSales AI',
    description:
      'Handles buyer qualification & property visit scheduling through AI voice conversations.',
    industry: 'Automobile',
    role: 'Automobile Sale Agent',
    status: 'Deployed',
    calls: 714,
    icon: 'car',
    tone: 'amber',
    createdBy: 'Sales Team',
    lastDeployed: '6h ago',
  },
];

export const INDUSTRY_ICON: Record<string, { icon: string; tone: Agent['tone'] }> = {
  'Real Estate': { icon: 'building2', tone: 'orange' },
  Recruitment: { icon: 'recruiter', tone: 'blue' },
  Healthcare: { icon: 'stethoscope', tone: 'teal' },
  Finance: { icon: 'bank', tone: 'purple' },
  Education: { icon: 'graduation', tone: 'sky' },
  Travel: { icon: 'plane', tone: 'red' },
  Automobile: { icon: 'car', tone: 'amber' },
  Insurance: { icon: 'shield', tone: 'green' },
};

// in-memory store until the backend is ready
@Injectable({ providedIn: 'root' })
export class AgentService {
  private readonly _agents = signal<Agent[]>(SEED);
  readonly agents = this._agents.asReadonly();

  getById(id: string): Agent | undefined {
    return this._agents().find((a) => a.id === id);
  }

  add(agent: Omit<Agent, 'id'>): Agent {
    const id =
      agent.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      Math.random().toString(36).slice(2, 6);
    const full = { ...agent, id };
    this._agents.update((l) => [full, ...l]);
    return full;
  }

  remove(id: string): void {
    this._agents.update((l) => l.filter((a) => a.id !== id));
  }

  setStatus(id: string, status: Agent['status']): void {
    this._agents.update((l) =>
      l.map((a) =>
        a.id === id
          ? { ...a, status, lastDeployed: status === 'Deployed' ? 'just now' : a.lastDeployed }
          : a,
      ),
    );
  }

  getAnalytics() {
    return {
      score: 82,
      breakdown: [
        { label: 'Conversion Quality', value: 91 },
        { label: 'Knowledge Accuracy', value: 96 },
        { label: 'Workflow Success', value: 98 },
        { label: 'Intent Detection', value: 91 },
        { label: 'Lead Qualification', value: 88 },
        { label: 'Escalation Handing', value: 90 },
        { label: 'Conversion Performance', value: 86 },
        { label: 'Compliance Safety', value: 99 },
      ],
      strengths: ['Excellent KB Usage', 'High workflow Completion', 'Strong Customer Engagement'],
      improvements: ['Pricing Objection', 'Demo Booking Conversion', 'Follow-up Optimmization'],
      metrics: [
        { label: 'Total Calls', icon: 'file', value: '12,482' },
        { label: 'Conversion Rate', icon: 'eye', value: '18%' },
        { label: 'Calls Today', icon: 'link', value: '482' },
        { label: 'Qualified Leads', icon: 'star4', value: '1,282' },
        { label: 'Live Calls', icon: 'record', value: '12' },
        { label: 'Appointment Booked', icon: 'eye', value: '218' },
        { label: 'Avg Duration', icon: 'clock', value: '4m 32s' },
        { label: 'Escalation Rate', icon: 'support', value: '3.2%' },
      ],
      bestCampaign: { name: 'Renewal Campaign', calls: '1,100', conversion: '27%' },
      worstCampaign: { name: 'Healthcare Outreach', calls: '2,800', conversion: '12%' },
      activity: [
        { emoji: '🏡', title: 'Site Visit Booked', text: 'Scheduled for Saturday · 11:30 AM' },
        { emoji: '🔥', title: 'Hot Lead Escalated', text: 'Scheduled for Saturday · 11:30 AM' },
        { emoji: '📞', title: 'Callback Requested', text: 'Customer asked for evening callback' },
        {
          emoji: '💬',
          title: 'Property Recommendation Shared',
          text: 'Shared 3 premium apartment options',
        },
        { emoji: '🏡', title: 'Site Visit Booked', text: 'Scheduled for Saturday · 11:30 AM' },
        { emoji: '🔥', title: 'Hot Lead Escalated', text: 'Scheduled for Saturday · 11:30 AM' },
        { emoji: '📞', title: 'Callback Requested', text: 'Customer asked for evening callback' },
      ],
      trends: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        series: [
          { name: 'Conversion', color: '#3b9cff', values: [42, 55, 48, 66, 60, 72, 68] },
          { name: 'Calls', color: '#a1a1aa', values: [120, 140, 132, 160, 150, 110, 98] },
          { name: 'Appointments', color: '#7c3aed', values: [20, 28, 24, 35, 31, 26, 22] },
        ],
      },
      funnel: [
        { label: 'Calls Connected', value: 12482 },
        { label: 'Interested', value: 6240 },
        { label: 'Qualified Leads', value: 1282 },
        { label: 'Appointments Booked', value: 218 },
        { label: 'Deals Closed', value: 64 },
      ],
      scoreComponents: [
        {
          name: 'Conversation Quality',
          desc: 'Response quality, relevance, and engagement.',
          icon: 'chat',
          tone: 'purple',
        },
        {
          name: 'Knowledge Accuracy',
          desc: 'Correctness of information and answers.',
          icon: 'file',
          tone: 'blue',
        },
        {
          name: 'Workflow Success',
          desc: 'Task completion and process execution.',
          icon: 'workflow',
          tone: 'green',
        },
        {
          name: 'Intent Detection',
          desc: 'User intent and topic identification.',
          icon: 'target',
          tone: 'amber',
        },
        {
          name: 'Lead Qualification',
          desc: 'Lead assessment and categorization.',
          icon: 'user-check',
          tone: 'red',
        },
        {
          name: 'Conversion Performance',
          desc: 'Conversions, bookings, and outcomes.',
          icon: 'gauge',
          tone: 'red',
        },
        {
          name: 'Escalation Handling',
          desc: 'Appropriate human handoff management.',
          icon: 'refresh',
          tone: 'green',
        },
        {
          name: 'Compliance & Safety',
          desc: 'Policy, privacy and disclosure adherence.',
          icon: 'shield',
          tone: 'teal',
        },
      ],
    };
  }

  getLeads(): Lead[] {
    return [
      {
        id: 1,
        name: 'Satish Landkar',
        email: 'satishlandkar@gmail.com',
        phone: '+91 8668262766',
        location: 'Wagholi, Pune',
        created: '25/05/2026',
        status: 'Hot',
        color: '#6d5bd0',
      },
      {
        id: 2,
        name: 'Ankit Kapile',
        email: 'ankitkapile@gmail.com',
        phone: '+91 8668262766',
        location: 'Kharadi, Pune',
        created: '25/05/2026',
        status: 'Hot',
        color: '#10b981',
      },
      {
        id: 3,
        name: 'Ankita Chauhan',
        email: 'ankitachuahna@gmail.com',
        phone: '+91 8668262766',
        location: 'Wagholi, Pune',
        created: '25/05/2026',
        status: 'Hot',
        color: '#b4535b',
      },
      {
        id: 4,
        name: 'Kshitija Palakhe',
        email: 'kshitijapalake@gmail.com',
        phone: '+91 8668262766',
        location: 'Kharadi, Pune',
        created: '25/05/2026',
        status: 'Hot',
        color: '#14a37f',
      },
      {
        id: 5,
        name: 'Shubham Pharandhe',
        email: 'shubhamph@gmail.com',
        phone: '+91 8668262766',
        location: 'Wagholi, Pune',
        created: '25/05/2026',
        status: 'Hot',
        color: '#7c5cd6',
      },
      {
        id: 6,
        name: 'Nisha Sonune',
        email: 'nishasonune@gmail.com',
        phone: '+91 8668262766',
        location: 'Kharadi, Pune',
        created: '25/05/2026',
        status: 'Hot',
        color: '#d9622b',
      },
    ];
  }

  getTestTranscript(name: string): TranscriptLine[] {
    const first = name.split(' ')[0];
    return [
      {
        at: '00:01',
        speaker: 'Agent',
        text: `Hello ${first}, I'm calling from Premium Properties regarding luxury apartments in Baner. Is this a good time to talk?`,
      },
      {
        at: '00:13',
        speaker: 'Caller',
        text: "Yes, sure. I've been looking for options in Baner.",
      },
      {
        at: '00:17',
        speaker: 'Agent',
        text: 'Wonderful! We have some beautiful 3 BHK projects starting from 1.8 Crores. What would be your approximate budget range?',
      },
      {
        at: '00:29',
        speaker: 'Caller',
        text: 'My budget is around 2 Crores, maybe a little more if the property is good',
      },
      {
        at: '00:31',
        speaker: 'Agent',
        text: "That's perfect! We have an exclusive project with rooftop infinity pool and premium amenities priced at 1.95 Crores. Would you be interested in a site visit this weekend?",
      },
      { at: '00:44', speaker: 'Caller', text: 'Yes, Saturday morning works for me.' },
      {
        at: '00:47',
        speaker: 'Agent',
        text: "Great, I've booked your site visit for Saturday at 10 AM at Balewadi Heights. You'll get the brochure on WhatsApp shortly.",
      },
    ];
  }
}
