import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-robot-illustration',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 320 300" class="h-auto w-full" role="img" aria-label="Robot being assembled">
      <g
        fill="none"
        stroke="#18181b"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <!-- sparkles -->
        <path
          d="M58 52l6 6M70 40v9M44 66h9M248 60l-6 6M262 52h-8M250 40v8M30 140h8M34 136v8M240 120v8M236 124h8"
        />
        <!-- antenna -->
        <rect x="104" y="40" width="40" height="18" rx="6" fill="#fff" />
        <!-- head -->
        <rect x="60" y="56" width="128" height="86" rx="34" fill="#fff" />
        <rect x="78" y="72" width="92" height="56" rx="22" fill="#18181b" />
        <rect x="100" y="90" width="12" height="18" rx="5" fill="#fff" stroke="none" />
        <rect x="136" y="90" width="12" height="18" rx="5" fill="#fff" stroke="none" />
        <!-- ears -->
        <rect x="46" y="84" width="16" height="30" rx="6" fill="#fff" />
        <rect x="186" y="84" width="16" height="30" rx="6" fill="#fff" />
        <!-- body -->
        <path d="M74 146c-8 20-10 70-4 110h108c6-40 4-90-4-110z" fill="#fff" />
        <circle cx="124" cy="196" r="24" fill="#fff" />
        <circle cx="124" cy="196" r="12" fill="#18181b" />
        <path d="M128 190a6 6 0 0 1 0 10" stroke="#fff" />
        <!-- arm -->
        <path d="M176 170c18 6 26 18 28 34" />
        <!-- blocks -->
        <rect x="180" y="236" width="30" height="22" rx="3" fill="#fff" />
        <circle cx="190" cy="245" r="2" fill="#18181b" />
        <circle cx="200" cy="250" r="2" fill="#18181b" />
        <rect x="210" y="242" width="40" height="16" rx="3" fill="#fff" />
        <path d="M216 250h28" />
        <rect x="214" y="226" width="22" height="16" rx="3" fill="#fff" />
        <!-- floor -->
        <path d="M30 258h260" />
        <!-- boy -->
        <circle cx="262" cy="150" r="22" fill="#fff" />
        <path
          d="M240 146c0-20 14-30 30-26 10 3 16 12 14 22-6-6-14-8-24-6-8 2-14 6-20 10z"
          fill="#18181b"
        />
        <path d="M254 156h.01M268 156h.01M258 164c3 2 7 2 10 0" />
        <path d="M232 258c0-40 10-70 30-70s30 30 30 70z" fill="#7c3aed" stroke="#18181b" />
        <path d="M244 214c-12 2-22 4-30 6" />
        <rect x="198" y="212" width="18" height="12" rx="2" fill="#fff" />
        <path d="M282 212l8-36" />
        <path d="M288 176l4-14" stroke-width="3" />
        <circle cx="291" cy="160" r="2.5" fill="#ef4444" stroke="none" />
      </g>
      <g fill="#a1a1aa">
        <circle cx="40" cy="200" r="2" />
        <circle cx="290" cy="96" r="2" />
        <circle cx="214" cy="80" r="2" />
      </g>
    </svg>
  `,
})
export class RobotIllustration {}

@Component({
  selector: 'app-upload-illustration',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 200 200" class="h-auto w-full" role="img" aria-label="Upload documents">
      <g transform="rotate(-14 70 70)">
        <rect
          x="40"
          y="30"
          width="62"
          height="78"
          rx="4"
          fill="#fff"
          stroke="#c7d2fe"
          stroke-width="2"
        />
        <g fill="#5b7cfa">
          <rect x="48" y="42" width="8" height="8" rx="1" />
          <rect x="48" y="58" width="8" height="8" rx="1" />
          <rect x="48" y="74" width="8" height="8" rx="1" />
        </g>
        <g fill="#c7d2fe">
          <rect x="60" y="44" width="34" height="4" rx="2" />
          <rect x="60" y="60" width="34" height="4" rx="2" />
          <rect x="60" y="76" width="34" height="4" rx="2" />
        </g>
      </g>
      <g transform="rotate(12 130 60)">
        <rect
          x="98"
          y="22"
          width="62"
          height="78"
          rx="4"
          fill="#fff"
          stroke="#c7d2fe"
          stroke-width="2"
        />
        <g fill="#5b7cfa">
          <rect x="106" y="34" width="8" height="8" rx="1" />
          <rect x="106" y="50" width="8" height="8" rx="1" />
          <rect x="106" y="66" width="8" height="8" rx="1" />
        </g>
        <g fill="#c7d2fe">
          <rect x="118" y="36" width="34" height="4" rx="2" />
          <rect x="118" y="52" width="34" height="4" rx="2" />
          <rect x="118" y="68" width="34" height="4" rx="2" />
        </g>
      </g>
      <rect
        x="62"
        y="64"
        width="70"
        height="56"
        rx="3"
        fill="#fff"
        stroke="#c7d2fe"
        stroke-width="2"
      />
      <g fill="#c7d2fe">
        <rect x="72" y="76" width="50" height="4" rx="2" />
        <rect x="72" y="88" width="50" height="4" rx="2" />
      </g>
      <path
        d="M40 100a6 6 0 0 1 6-6h34l8 8h66a6 6 0 0 1 6 6v68a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z"
        fill="#f5b819"
      />
      <path
        d="M40 116a6 6 0 0 1 6-6h108a6 6 0 0 1 6 6v60a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z"
        fill="#fcc93a"
      />
      <path
        d="M100 168v-30M88 150l12-12 12 12"
        fill="none"
        stroke="#7c4a12"
        stroke-width="7"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <g fill="#a855f7">
        <path d="M44 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        <circle cx="172" cy="104" r="3" />
      </g>
      <g fill="#f59e0b"><circle cx="30" cy="100" r="2.5" /></g>
      <path
        d="M150 14l-4 8M160 18l-6 6M166 28l-8 2"
        stroke="#a855f7"
        stroke-width="2"
        stroke-linecap="round"
      />
    </svg>
  `,
})
export class UploadIllustration {}

@Component({
  selector: 'app-voice-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 64 64" [attr.width]="size()" [attr.height]="size()" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#f8ecc6" />
      <clipPath [attr.id]="'va' + variant()"><circle cx="32" cy="32" r="32" /></clipPath>
      <g [attr.clip-path]="'url(#va' + variant() + ')'">
        @switch (variant()) {
          @case (0) {
            <path d="M14 64c2-12 9-17 18-17s16 5 18 17z" fill="#f4a42b" />
            <path d="M28 47l4 8 4-8" fill="#fff" />
            <rect x="27" y="38" width="10" height="10" fill="#f2c39b" />
            <ellipse cx="32" cy="30" rx="11" ry="13" fill="#f6cfa8" />
            <path
              d="M20 26c0-10 7-14 13-14s12 4 11 13c-3-5-8-6-12-6-5 0-9 2-12 7z"
              fill="#8a4b1a"
            />
            <path
              d="M27 31h.01M37 31h.01"
              stroke="#222"
              stroke-width="2.4"
              stroke-linecap="round"
            />
            <path d="M28 37c2 2 6 2 8 0" stroke="#b45309" stroke-width="1.4" fill="none" />
          }
          @case (1) {
            <path d="M18 34c-4 16-2 26 4 30h20c6-4 8-14 4-30z" fill="#7a2e1d" />
            <path d="M14 64c2-11 9-15 18-15s16 4 18 15z" fill="#e74c8b" />
            <rect x="28" y="40" width="8" height="9" fill="#f2bfa0" />
            <ellipse cx="32" cy="31" rx="10" ry="12" fill="#f6cfb4" />
            <path
              d="M21 30c0-12 6-16 12-16 7 0 11 6 10 15-4-2-6-6-8-9-3 5-8 8-14 10z"
              fill="#8b3a22"
            />
            <path
              d="M28 32h.01M36 32h.01"
              stroke="#222"
              stroke-width="2.2"
              stroke-linecap="round"
            />
            <path d="M29 37c2 1.5 4 1.5 6 0" stroke="#be123c" stroke-width="1.4" fill="none" />
          }
          @case (2) {
            <path d="M12 64c2-12 10-17 20-17s18 5 20 17z" fill="#1e3a8a" />
            <path d="M27 47l5 9 5-9z" fill="#fff" />
            <path d="M31 50l1 10 1-10z" fill="#dc2626" />
            <rect x="27" y="38" width="10" height="10" fill="#efc29c" />
            <ellipse cx="32" cy="29" rx="11" ry="13" fill="#f3cfa6" />
            <path
              d="M21 26c-1-9 6-14 12-14 7 0 12 5 11 13-3-4-7-6-12-5-4 1-8 3-11 6z"
              fill="#1f2937"
            />
            <path
              d="M27 30h.01M37 30h.01"
              stroke="#222"
              stroke-width="2.4"
              stroke-linecap="round"
            />
            <path d="M28 36c2 2 6 2 8 0" stroke="#92400e" stroke-width="1.4" fill="none" />
          }
          @default {
            <path d="M17 30c-3 18 0 28 6 34h18c6-6 9-16 6-34z" fill="#9a3412" />
            <path d="M14 64c2-11 9-15 18-15s16 4 18 15z" fill="#c2410c" />
            <rect x="28" y="40" width="8" height="9" fill="#e9b48f" />
            <ellipse cx="32" cy="31" rx="10" ry="12" fill="#f1c6a3" />
            <path
              d="M21 31c-1-12 5-17 12-17 6 0 11 5 10 14-5 0-10-3-12-7-2 4-5 8-10 10z"
              fill="#7c2d12"
            />
            <path
              d="M28 32h.01M36 32h.01"
              stroke="#222"
              stroke-width="2.2"
              stroke-linecap="round"
            />
            <path d="M29 37c2 1.5 4 1.5 6 0" stroke="#9f1239" stroke-width="1.4" fill="none" />
          }
        }
      </g>
    </svg>
  `,
})
export class VoiceAvatar {
  readonly variant = input(0);
  readonly size = input(56);
}

@Component({
  selector: 'app-ai-chat-illustration',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 64 48" width="56" height="42" aria-hidden="true">
      <rect x="22" y="2" width="26" height="13" rx="3" fill="#22c1c3" />
      <path d="M28 15l-3 4 6-4" fill="#22c1c3" />
      <rect x="34" y="10" width="26" height="12" rx="3" fill="#2f80ed" />
      <path d="M52 22l3 4-6-4" fill="#2f80ed" />
      <g fill="#fff">
        <rect x="26" y="6" width="12" height="2" rx="1" />
        <rect x="38" y="14" width="16" height="2" rx="1" />
      </g>
      <rect x="6" y="24" width="18" height="14" rx="5" fill="#e5e7eb" stroke="#6b7280" />
      <rect x="10" y="28" width="10" height="5" rx="2" fill="#374151" />
      <path d="M8 46c1-5 4-7 7-7s6 2 7 7z" fill="#93c5fd" />
      <circle cx="44" cy="32" r="6" fill="#f6cfb4" />
      <path d="M38 31c0-5 3-7 6-7s6 2 6 7c-2-2-4-3-6-3s-4 1-6 3z" fill="#7c2d12" />
      <path d="M35 46c1-5 5-7 9-7s8 2 9 7z" fill="#f472b6" />
    </svg>
  `,
})
export class AiChatIllustration {}

@Component({
  selector: 'app-puzzle-illustration',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
      <path
        d="M8 14h9a5 5 0 1 1 10 0h9v9a5 5 0 1 1 0 10v9H27a5 5 0 1 0-10 0H8V33a5 5 0 1 0 0-10z"
        fill="#f5c518"
        transform="rotate(-12 24 28)"
      />
      <path
        d="M8 14h9a5 5 0 1 1 10 0h9"
        fill="none"
        stroke="#fde68a"
        stroke-width="2"
        transform="rotate(-12 24 28)"
      />
    </svg>
  `,
})
export class PuzzleIllustration {}

@Component({
  selector: 'app-db-illustration',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
      @for (y of [6, 15, 24]; track y) {
        <path [attr.d]="'M6 ' + y + 'v8c0 2.2 6.3 4 14 4s14-1.8 14-4v-8'" fill="#cbd5e1" />
        <ellipse cx="20" [attr.cy]="y" rx="14" ry="4" fill="#e2e8f0" />
        <circle cx="29" [attr.cy]="y + 6" r="1.2" fill="#f59e0b" />
      }
    </svg>
  `,
})
export class DbIllustration {}

@Component({
  selector: 'app-doc-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 24 30" [attr.width]="size() * 0.8" [attr.height]="size()" aria-hidden="true">
      <path d="M2 2h14l6 6v20H2z" fill="#d4d4d8" />
      <path d="M16 2v6h6" fill="#a1a1aa" />
      <g fill="#fff">
        <rect x="5" y="12" width="13" height="1.6" rx=".8" />
        <rect x="5" y="16" width="13" height="1.6" rx=".8" />
        <rect x="5" y="20" width="9" height="1.6" rx=".8" />
      </g>
    </svg>
  `,
})
export class DocIcon {
  readonly size = input(30);
}
