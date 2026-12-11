import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-folder-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg [attr.width]="size()" [attr.height]="size() * 0.8" viewBox="0 0 40 32" aria-hidden="true">
      <path
        d="M2 4a2 2 0 0 1 2-2h11l4 4h17a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"
        fill="#f5b819"
      />
      <rect x="20" y="4" width="13" height="6" rx="1" fill="#f0567a" />
      <path
        d="M2 11a2 2 0 0 1 2-2h32a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"
        fill="#fcd34d"
      />
    </svg>
  `,
})
export class FolderIcon {
  readonly size = input(40);
}
