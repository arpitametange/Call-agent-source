import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { Toast } from '../../components/toast/toast';
import { Sidebar } from '../../components/sidebar/sidebar';
import { Topbar } from '../../components/topbar/topbar';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Sidebar, Topbar, Toast],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex min-h-screen bg-white">
      <app-sidebar [open]="menuOpen()" (close)="menuOpen.set(false)" />
      <div class="min-w-0 flex-1">
        <header class="relative z-20 px-4 pt-3 sm:px-6 lg:pr-3 lg:pl-5">
          <app-topbar
            [title]="pageTitle()"
            [userName]="user()?.name ?? ''"
            [userEmail]="user()?.email ?? ''"
            (menu)="menuOpen.set(true)"
            (logout)="logout()"
          />
        </header>
        <main class="px-4 pt-4 pb-8 sm:px-6 lg:pr-3 lg:pl-5">
          <router-outlet />
        </main>
        <app-toast />
      </div>
    </div>
  `,
})
export class MainLayout {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly menuOpen = signal(false);
  private readonly route = inject(ActivatedRoute);
  protected readonly user = computed(() => this.auth.user());

  // title shown in the header comes from the deepest route with data.header
  protected readonly pageTitle = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      startWith(null),
      map(() => {
        let r = this.route.snapshot;
        let title = '';
        while (r) {
          title = (r.data['header'] as string) ?? title;
          r = r.firstChild!;
        }
        return title;
      }),
    ),
    { initialValue: '' },
  );

  protected logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
