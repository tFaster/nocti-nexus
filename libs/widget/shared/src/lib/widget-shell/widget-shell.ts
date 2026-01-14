import { NgComponentOutlet } from "@angular/common";
import { ChangeDetectionStrategy, Component, effect, inject, input, signal, type Type } from '@angular/core';
import { WIDGET_REGISTRY, type WidgetLoader, type WidgetType } from "@nocti-nexus/widget-model";

@Component({
  selector: 'nn-widget-shell',
  imports: [
    NgComponentOutlet
  ],
  templateUrl: './widget-shell.html',
  styleUrl: './widget-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WidgetShell {
  readonly #widgetRegistry = inject(WIDGET_REGISTRY);

  public readonly type = input.required<WidgetType>();
  public readonly data = input.required<Record<string, unknown>>();

  protected readonly loadedComponent = signal<Type<unknown> | null>(null);
  protected readonly widgetInputs = signal<Record<string, unknown>>({});

  constructor() {
    effect(() => {
      this.#load();
    });
  }

  async #load() {
    const loader: WidgetLoader | undefined = this.#widgetRegistry[this.type()];

    if (loader) {
      try {
        const componentClass = await loader();
        this.loadedComponent.set(componentClass);
        this.widgetInputs.set({config: this.data()});
      } catch (err) {
        console.error(`Failed to load widget: ${this.type()}`, err);
      }
    }
  }

}
