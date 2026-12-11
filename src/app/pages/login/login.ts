import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Logo } from '../../components/logo/logo';
import { Icon } from '../../components/icon/icon';
import { VoiceWave } from '../../components/voice-wave/voice-wave';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, Logo, Icon, VoiceWave],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.html',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly showPassword = signal(false);
  protected readonly submitting = signal(false);
  protected readonly notice = signal('');

  protected readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  protected readonly features = [
    { icon: 'user', title: 'Human-like Conversations', text: 'Natural, fluid and engaging calls.' },
    { icon: 'zap', title: 'Instant Responses', text: 'Never miss a lead or opportunity.' },
    { icon: 'clock', title: '24/7 Availability', text: 'AI agents work while you rest.' },
  ];

  protected invalid(name: 'email' | 'password'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    const { email, password } = this.form.getRawValue();
    // fake a bit of network delay
    setTimeout(() => {
      this.auth.login(email, password);
      this.router.navigateByUrl('/dashboard');
    }, 500);
  }

  protected social(provider: string): void {
    this.auth.login(`demo@${provider.toLowerCase()}.com`, '');
    this.router.navigateByUrl('/dashboard');
  }

  protected forgot(): void {
    this.notice.set('If an account exists for that email, a reset link has been sent.');
  }
}
