import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RobotIllustration } from '../../../../components/illustrations/illustrations';
import { WizardActions } from '../../../../components/wizard-actions/wizard-actions';
import { AgentDraftService } from '../../../../core/services/agent-draft.service';

export const INDUSTRIES = [
  'Real Estate',
  'Healthcare',
  'Finance',
  'Education',
  'Recruitment',
  'Travel',
  'Automobile',
  'Insurance',
];
export const ROLES = [
  'Sales Agent',
  'Support Agent',
  'Appointment Setter',
  'Lead Qualifier',
  'Collections Agent',
  'Survey Agent',
];
export const LANGUAGES = ['English', 'Hindi', 'Marathi', 'Gujarati', 'Tamil', 'Telugu', 'Bengali'];

@Component({
  selector: 'app-basic-setup-step',
  imports: [ReactiveFormsModule, RobotIllustration, WizardActions],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid gap-4 lg:grid-cols-[1fr_minmax(0,460px)] xl:grid-cols-[1fr_520px]">
      <div class="hidden items-center justify-center lg:flex">
        <div class="w-full max-w-[340px]"><app-robot-illustration /></div>
      </div>

      <form
        class="flex flex-col rounded-xl bg-white p-4 sm:p-5"
        [formGroup]="form"
        (ngSubmit)="next()"
        novalidate
      >
        <h2 class="wiz-title">Agent Configuration</h2>
        <p class="wiz-sub">Define your AI agent's core attributes</p>

        <div class="mt-4 rounded-lg bg-[#f4f4f5] p-3 sm:p-4">
          <label class="mb-1 block text-[11px] text-ink" for="agent-name">Agent Name</label>
          <input
            id="agent-name"
            class="field-white"
            formControlName="name"
            placeholder="Enter Agent Name"
            [class.!border-red-400]="invalid('name')"
          />
          @if (invalid('name')) {
            <p class="mt-1 text-[10.5px] text-red-600">Give your agent a name.</p>
          }

          <div class="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label class="mb-1 block text-[11px] text-ink" for="industry">Industry</label>
              <select
                id="industry"
                class="field-white select-chevron"
                formControlName="industry"
                [class.!border-red-400]="invalid('industry')"
              >
                <option value="" disabled>Select Industry</option>
                @for (i of industries; track i) {
                  <option [value]="i">{{ i }}</option>
                }
              </select>
            </div>
            <div>
              <label class="mb-1 block text-[11px] text-ink" for="role">Agent Role</label>
              <select
                id="role"
                class="field-white select-chevron"
                formControlName="role"
                [class.!border-red-400]="invalid('role')"
              >
                <option value="" disabled>Select Role</option>
                @for (r of roles; track r) {
                  <option [value]="r">{{ r }}</option>
                }
              </select>
            </div>
            <div>
              <label class="mb-1 block text-[11px] text-ink" for="lang1">Primary Language</label>
              <select
                id="lang1"
                class="field-white select-chevron"
                formControlName="primaryLanguage"
                [class.!border-red-400]="invalid('primaryLanguage')"
              >
                <option value="" disabled>Select Primary Language</option>
                @for (l of languages; track l) {
                  <option [value]="l">{{ l }}</option>
                }
              </select>
            </div>
            <div>
              <label class="mb-1 block text-[11px] text-ink" for="lang2">Secondary Language</label>
              <select
                id="lang2"
                class="field-white select-chevron"
                formControlName="secondaryLanguage"
              >
                <option value="">Select Secondary Language</option>
                @for (l of languages; track l) {
                  @if (l !== form.value.primaryLanguage) {
                    <option [value]="l">{{ l }}</option>
                  }
                }
              </select>
            </div>
          </div>
          @if (
            form.touched && (invalid('industry') || invalid('role') || invalid('primaryLanguage'))
          ) {
            <p class="mt-2 text-[10.5px] text-red-600">
              Industry, role and primary language are required.
            </p>
          }
        </div>

        <div class="mt-3 rounded-lg bg-[#f4f4f5] p-3 sm:p-4">
          <label class="mb-1 block text-[11px] text-ink" for="goal">Business Goal</label>
          <textarea
            id="goal"
            rows="4"
            class="field-white resize-none"
            formControlName="goal"
            placeholder="Enter your business goal"
          ></textarea>
        </div>

        <app-wizard-actions class="mt-auto pt-8" [showBack]="false" (next)="next()" />
      </form>
    </div>
  `,
})
export class BasicSetupStep {
  private draft = inject(AgentDraftService);
  private router = inject(Router);

  industries = INDUSTRIES;
  roles = ROLES;
  languages = LANGUAGES;

  form = inject(FormBuilder).nonNullable.group({
    name: [this.draft.basic().name, [Validators.required, Validators.maxLength(40)]],
    industry: [this.draft.basic().industry, Validators.required],
    role: [this.draft.basic().role, Validators.required],
    primaryLanguage: [this.draft.basic().primaryLanguage, Validators.required],
    secondaryLanguage: [this.draft.basic().secondaryLanguage],
    goal: [this.draft.basic().goal],
  });

  invalid(name: keyof typeof this.form.controls) {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  next() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.draft.basic.set(this.form.getRawValue());
    this.draft.complete(0);
    this.router.navigate(['/agents/create/behavior']);
  }
}
