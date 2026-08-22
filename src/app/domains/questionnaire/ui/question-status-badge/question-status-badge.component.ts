import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import type { QuestionStatus } from '@questionnaire/data-access';

interface BadgeStyle {
  label: string;
  pill: string;
  dot: string;
}

const BADGE_STYLES: Record<QuestionStatus, BadgeStyle> = {
  active: { label: 'Active', pill: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  draft: { label: 'Draft', pill: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500' },
  archived: { label: 'Archived', pill: 'bg-gray-100 text-gray-500', dot: 'bg-gray-400' },
};

/**
 * Status pill for a single question.
 *
 * Replaces the three-branch `@if/@else` chain that used to sit inline in the
 * list template — the status→style mapping now lives in one place.
 */
@Component({
  selector: 'app-question-status-badge',
  templateUrl: './question-status-badge.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestionStatusBadgeComponent {
  readonly status = input.required<QuestionStatus>();

  protected readonly badge = computed(() => BADGE_STYLES[this.status()]);
}
