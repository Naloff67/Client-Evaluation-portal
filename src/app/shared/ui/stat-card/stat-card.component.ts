import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Accent colours available to a stat tile. */
export type StatCardTone = 'neutral' | 'positive' | 'warning' | 'muted';

const TONE_CLASSES: Record<StatCardTone, { label: string; value: string }> = {
  neutral: { label: 'text-gray-500', value: 'text-gray-900' },
  positive: { label: 'text-emerald-600', value: 'text-emerald-600' },
  warning: { label: 'text-amber-600', value: 'text-amber-600' },
  muted: { label: 'text-gray-400', value: 'text-gray-400' },
};

/**
 * A single metric tile.
 *
 * Lives in `shared/ui` rather than in a domain: it knows nothing about
 * questions, users, or any other entity — just a label, a number and a tone.
 * Any domain may use it; it may never import from one.
 */
@Component({
  selector: 'app-stat-card',
  templateUrl: './stat-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly tone = input<StatCardTone>('neutral');

  protected toneClasses(): { label: string; value: string } {
    return TONE_CLASSES[this.tone()];
  }
}
