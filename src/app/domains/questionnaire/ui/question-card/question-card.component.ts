import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import type { Question } from '@questionnaire/data-access';
import { questionTypeLabel } from '@questionnaire/util';

import { QuestionStatusBadgeComponent } from '../question-status-badge/question-status-badge.component';

/**
 * One row in the questionnaire list.
 *
 * Dumb by contract: it renders the question it is given and reports intent
 * upwards via outputs. Deciding what "edit" or "delete" actually *does* is the
 * routed feature component's job.
 */
@Component({
  selector: 'app-question-card',
  imports: [QuestionStatusBadgeComponent],
  templateUrl: './question-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestionCardComponent {
  readonly question = input.required<Question>();

  readonly edit = output<Question>();
  readonly remove = output<Question>();

  protected readonly typeLabel = questionTypeLabel;
}
