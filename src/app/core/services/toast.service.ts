import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  title: string;
  text?: string;
  kind: 'success' | 'info';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly current = signal<ToastMessage | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  show(title: string, text?: string, kind: ToastMessage['kind'] = 'info', ms = 3500): void {
    this.current.set({ title, text, kind });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.dismiss(), ms);
  }

  dismiss(): void {
    this.current.set(null);
  }
}
