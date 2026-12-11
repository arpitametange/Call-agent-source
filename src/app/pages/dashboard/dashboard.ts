import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StatCard } from '../../components/stat-card/stat-card';
import { SegmentedTabs } from '../../components/segmented-tabs/segmented-tabs';
import { FilterSelect } from '../../components/filter-select/filter-select';
import { LineChart } from '../../components/line-chart/line-chart';
import { BarChart } from '../../components/bar-chart/bar-chart';
import { ActivityCard } from '../../components/activity-card/activity-card';
import { LiveCallRow } from '../../components/live-call-row/live-call-row';
import { ToastService } from '../../core/services/toast.service';
import { DashboardService, Period } from '../../core/services/dashboard.service';
import { AuthService } from '../../core/services/auth.service';
import { LiveCall } from '../../core/models/models';

@Component({
  selector: 'app-dashboard',
  imports: [StatCard, SegmentedTabs, FilterSelect, LineChart, BarChart, ActivityCard, LiveCallRow],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly data = inject(DashboardService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly firstName = computed(() => (this.auth.user()?.name ?? 'there').split(' ')[0]);
  protected readonly greeting = (() => {
    const h = new Date().getHours();
    return h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening';
  })();

  protected readonly periods: Period[] = ['Daily', 'Weekly', 'Monthly'];
  protected readonly period = signal<string>('Daily');
  protected readonly stats = computed(() => this.data.getStats(this.period() as Period));

  protected readonly chartRange = signal('Monthly');
  protected readonly campaignRange = signal('Last week');
  protected readonly activityRange = signal('Today');

  protected readonly callsVsConv = this.data.getCallsVsConversions();
  protected readonly campaigns = this.data.getCampaignPerformance();
  protected readonly activity = this.data.getActivity();
  protected readonly liveCalls = signal<LiveCall[]>(this.data.getLiveCalls());
  protected readonly activeCount = computed(() => 33 + this.liveCalls().length);

  private readonly toast = inject(ToastService);

  protected notify(msg: string): void {
    this.toast.show(msg);
  }

  protected viewDetails(): void {
    this.router.navigate(['/agents', 'real-estate-sales-agent']);
  }

  protected endCall(call: LiveCall): void {
    this.liveCalls.update((list) => list.filter((c) => c.id !== call.id));
    this.notify(`Call with ${call.name} ended.`);
  }
}
