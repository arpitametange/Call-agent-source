import { Injectable } from '@angular/core';
import { ActivityItem, ChartPoint, LiveCall, StatMetric } from '../models/models';

export type Period = 'Daily' | 'Weekly' | 'Monthly';

// mock data for now, swap these for HttpClient calls once the API is ready
@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly statsByPeriod: Record<Period, StatMetric[]> = {
    Daily: [
      {
        label: 'Calls Today',
        icon: 'headset',
        value: '200',
        delta: 12,
        trend: 'up',
        caption: 'vs Last Month',
      },
      {
        label: 'AI Confidence',
        icon: 'user',
        value: '92%',
        delta: 12,
        trend: 'up',
        caption: 'vs Last Month',
      },
      {
        label: 'Live Calls',
        icon: 'building',
        value: '126',
        delta: 12,
        trend: 'up',
        caption: 'vs Last Month',
      },
      {
        label: 'Conversion Rate',
        icon: 'file',
        value: '38%',
        delta: 12,
        trend: 'down',
        caption: 'vs Last Month',
      },
    ],
    Weekly: [
      {
        label: 'Calls This Week',
        icon: 'headset',
        value: '1,284',
        delta: 8,
        trend: 'up',
        caption: 'vs Last Month',
      },
      {
        label: 'AI Confidence',
        icon: 'user',
        value: '90%',
        delta: 3,
        trend: 'up',
        caption: 'vs Last Month',
      },
      {
        label: 'Live Calls',
        icon: 'building',
        value: '126',
        delta: 5,
        trend: 'up',
        caption: 'vs Last Month',
      },
      {
        label: 'Conversion Rate',
        icon: 'file',
        value: '41%',
        delta: 4,
        trend: 'up',
        caption: 'vs Last Month',
      },
    ],
    Monthly: [
      {
        label: 'Calls This Month',
        icon: 'headset',
        value: '5,620',
        delta: 15,
        trend: 'up',
        caption: 'vs Last Month',
      },
      {
        label: 'AI Confidence',
        icon: 'user',
        value: '91%',
        delta: 2,
        trend: 'down',
        caption: 'vs Last Month',
      },
      {
        label: 'Live Calls',
        icon: 'building',
        value: '126',
        delta: 9,
        trend: 'up',
        caption: 'vs Last Month',
      },
      {
        label: 'Conversion Rate',
        icon: 'file',
        value: '39%',
        delta: 6,
        trend: 'up',
        caption: 'vs Last Month',
      },
    ],
  };

  getStats(period: Period): StatMetric[] {
    return this.statsByPeriod[period];
  }

  getCallsVsConversions(): { calls: ChartPoint[]; conversions: ChartPoint[] } {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
    const calls = [180, 235, 240, 295, 285, 255, 280];
    const conv = [205, 185, 195, 245, 215, 195, 155];
    return {
      calls: months.map((label, i) => ({ label, value: calls[i] })),
      conversions: months.map((label, i) => ({ label, value: conv[i] })),
    };
  }

  getCampaignPerformance(): ChartPoint[] {
    return [
      { label: 'Finance', value: 53 },
      { label: 'Real estate', value: 93 },
      { label: 'Legal', value: 85 },
      { label: 'SaaS', value: 77 },
      { label: 'Healthcare', value: 33 },
    ];
  }

  getActivity(): ActivityItem[] {
    return [
      {
        id: 1,
        kind: 'booked',
        title: 'Appointment Booked',
        description: 'Sarah AI successfully booked a demo with healthcare lead.',
        time: '2m',
      },
      {
        id: 2,
        kind: 'hot-lead',
        title: 'Hot Lead Detected',
        description: 'Sarah AI successfully booked a demo with healthcare lead.',
        time: '10m',
      },
      {
        id: 3,
        kind: 'escalation',
        title: 'Human Escalation',
        description: 'Customer transferred to sales team for pricing negotiation.',
        time: '12m',
      },
      {
        id: 4,
        kind: 'risk',
        title: 'AI Risk Alert',
        description: 'AI Risk Alert Low AI confidence detected in legal discussion.',
        time: '16m',
      },
      {
        id: 5,
        kind: 'booked',
        title: 'Appointment Booked',
        description: 'Sarah AI successfully booked a demo with healthcare lead.',
        time: '18m',
      },
    ];
  }

  getLiveCalls(): LiveCall[] {
    return [
      {
        id: 1,
        name: 'Sarah Johnson',
        agent: 'Nova-03',
        duration: '4m 12s',
        confidence: 96,
        color: '#7c6fd6',
      },
      {
        id: 2,
        name: 'Michael Park',
        agent: 'Aria-01',
        duration: '2m 48s',
        confidence: 70,
        color: '#2fae86',
      },
      {
        id: 3,
        name: 'Lisa Kim',
        agent: 'Echo-02',
        duration: '1m 05s',
        confidence: 88,
        color: '#e5735f',
      },
      {
        id: 4,
        name: 'David Chen',
        agent: 'Nova-03',
        duration: '6m 31s',
        confidence: 54,
        color: '#3b82f6',
      },
    ];
  }
}
