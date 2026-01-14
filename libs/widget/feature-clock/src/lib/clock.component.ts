import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, input, signal } from '@angular/core';
import { type WidgetInstance } from "@nocti-nexus/widget-model";

@Component({
  selector: 'nn-clock',
  imports: [],
  templateUrl: './clock.component.html',
  styleUrl: './clock.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClockComponent implements WidgetInstance<unknown> {
  public readonly config = input<unknown>()

  readonly #now = signal<Date>(new Date());

  protected readonly dateString = computed(() => {
    return this.#now().toLocaleDateString('de', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    })
  })

  protected readonly timeString = computed(() => {
    return this.#now().toLocaleTimeString('de', {
      hour: '2-digit',
      minute: '2-digit'
    })
  })

  constructor() {
    const intervalId = setInterval(() => {
      this.#now.set(new Date());
    }, 1000);

    inject(DestroyRef).onDestroy(() => {
      clearInterval(intervalId);
    })
  }
}
