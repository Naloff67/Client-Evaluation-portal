/**
 * Questionnaire domain types.
 *
 * Framework-free shapes — no Angular imports — so the same contracts hold
 * whether questions come from the current in-memory stub or a REST API.
 */

export type QuestionType = 'multiple-choice' | 'text' | 'rating' | 'yes-no';

export type QuestionStatus = 'active' | 'draft' | 'archived';

/** Status plus the `all` sentinel used by the list filter UI. */
export type QuestionStatusFilter = QuestionStatus | 'all';

export interface Question {
  id: number;
  text: string;
  category: string;
  type: QuestionType;
  status: QuestionStatus;
  createdAt: string;
}

/** The filter criteria a questionnaire list applies to a `Question[]`. */
export interface QuestionFilters {
  search: string;
  status: QuestionStatusFilter;
  category: string;
}

/** Per-status tallies rendered by the summary tiles. */
export interface QuestionCounts {
  total: number;
  active: number;
  draft: number;
  archived: number;
}
