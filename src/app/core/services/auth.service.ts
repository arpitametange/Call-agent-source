import { Injectable, computed, signal } from '@angular/core';
import { User } from '../models/models';

const KEY = 'call-agent.user';

// mock auth: any valid email + 6 char password works, session lives in localStorage
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _user = signal<User | null>(this.restore());
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);

  login(email: string, _password: string): void {
    const user: User = { email, name: nameFromEmail(email) };
    this._user.set(user);
    try {
      localStorage.setItem(KEY, JSON.stringify(user));
    } catch {}
  }

  logout(): void {
    this._user.set(null);
    try {
      localStorage.removeItem(KEY);
    } catch {}
  }

  private restore(): User | null {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }
}

// "arpita.metange99@gmail.com" -> "Arpita Metange"
function nameFromEmail(email: string): string {
  const name = email
    .split('@')[0]
    .replace(/[0-9]/g, '')
    .split(/[._\-+]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');

  return name || 'User';
}