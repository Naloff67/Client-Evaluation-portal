import type { QuestionType } from '../data-access/question.model';

/**
 * Display labels for `QuestionType`.
 *
 * `util` is the bottom layer, so it only ever takes a *type-only* import of a
 * domain model — erased at compile time, so no runtime dependency on
 * `data-access` is created and the layer graph stays acyclic.
 */
const TYPE_LABELS: Record<QuestionType, string> = {
  'multiple-choice': 'Multiple Choice',
  'text': 'Free Text',
  'rating': 'Rating',
  'yes-no': 'Yes / No',
};

export function questionTypeLabel(type: QuestionType): string {
  return TYPE_LABELS[type];
}
