import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="grid shrink-0 place-items-center rounded-full font-medium text-white"
      [style.width.px]="size()"
      [style.height.px]="size()"
      [style.background]="color()"
      [style.font-size.px]="size() * 0.36"
      >{{ initials() }}</span
    >
  `,
})
export class Avatar {
  readonly name = input.required<string>();
  readonly color = input('#7c3aed');
  readonly size = input(40);
  protected readonly initials = computed(() =>
    this.name()
      .split(/[\s-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]!.toUpperCase())
      .join(''),
  );
}
