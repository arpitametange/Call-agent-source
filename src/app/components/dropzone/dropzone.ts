import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { FolderIcon } from '../illustrations/folder-icon';

@Component({
  selector: 'app-dropzone',
  imports: [FolderIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <label
      class="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 text-center transition"
      [style.min-height.px]="height()"
      [class]="
        over()
          ? 'border-brand-500 bg-brand-50'
          : 'border-[#c7c7cc] bg-[#fafafb] hover:border-brand-400'
      "
      (dragover)="$event.preventDefault(); over.set(true)"
      (dragleave)="over.set(false)"
      (drop)="onDrop($event)"
    >
      <input
        type="file"
        class="sr-only"
        [attr.accept]="accept()"
        [multiple]="multiple()"
        (change)="onPick($event)"
      />
      <app-folder-icon [size]="30" />
      <span class="mt-3 text-[12px] font-medium text-ink"
        >Drop Files Here Or Click To <span class="text-brand-600">Upload</span></span
      >
      <span class="mt-1 text-[10px] text-[#52525b]">{{ hint() }}</span>
    </label>
  `,
})
export class Dropzone {
  readonly accept = input('.pdf,.docx,.csv,.xlsx,.txt');
  readonly hint = input('PDF · DOCX · CSV · XLSX · TXT');
  readonly multiple = input(true);
  readonly height = input(150);
  readonly files = output<File[]>();
  protected readonly over = signal(false);

  protected onPick(e: Event): void {
    const el = e.target as HTMLInputElement;
    if (el.files?.length) this.files.emit(Array.from(el.files));
    el.value = '';
  }

  protected onDrop(e: DragEvent): void {
    e.preventDefault();
    this.over.set(false);
    const f = e.dataTransfer?.files;
    if (f?.length) this.files.emit(Array.from(f));
  }
}
