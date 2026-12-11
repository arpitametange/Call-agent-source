import { ChangeDetectionStrategy, Component } from '@angular/core';

function wave(
  x0: number,
  x1: number,
  mid: number,
  amp: number,
  cycles: number,
  cy: number,
): string {
  const steps = 400;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    const t = (x - mid) / ((x1 - x0) / 2);
    const env = Math.exp(-t * t * 5) * (0.75 + 0.25 * Math.cos(t * 9));
    const y = cy + Math.sin(((x - x0) / (x1 - x0)) * Math.PI * 2 * cycles) * amp * env;
    d += `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
}

@Component({
  selector: 'app-voice-wave',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 680 220" class="h-auto w-full" aria-hidden="true">
      <defs>
        <radialGradient id="vw-glow">
          <stop offset="0.55" stop-color="#c4b5fd" stop-opacity=".35" />
          <stop offset="1" stop-color="#ede9fe" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="vw-phone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#b38bff" />
          <stop offset="1" stop-color="#8b3ff0" />
        </linearGradient>
        <filter id="vw-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#a78bfa" flood-opacity=".45" />
        </filter>
      </defs>
      <path d="M0,110 H260 M420,110 H680" stroke="#c4a5ff" stroke-width="2" />
      <path [attr.d]="left" fill="none" stroke="#b387ff" stroke-width="2.4" class="wave" />
      <path [attr.d]="right" fill="none" stroke="#b387ff" stroke-width="2.4" class="wave" />
      <circle cx="340" cy="110" r="108" fill="url(#vw-glow)" />
      <circle cx="340" cy="110" r="90" fill="none" stroke="#e9ddff" stroke-width="1" />
      <circle cx="340" cy="110" r="68" fill="#fff" filter="url(#vw-shadow)" />
      <g transform="translate(306 76) scale(2.85)" fill="url(#vw-phone)">
        <path
          d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
        />
      </g>
    </svg>
  `,
  styles: `
    .wave {
      transform-origin: center;
      animation: breathe 2.4s ease-in-out infinite;
    }
    @keyframes breathe {
      0%,
      100% {
        transform: scaleY(1);
      }
      50% {
        transform: scaleY(0.82);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .wave {
        animation: none;
      }
    }
  `,
})
export class VoiceWave {
  protected readonly left = wave(30, 270, 140, 48, 15, 110);
  protected readonly right = wave(410, 650, 540, 48, 15, 110);
}
