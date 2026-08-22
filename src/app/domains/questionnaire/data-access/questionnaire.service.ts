import { Injectable, computed, signal } from '@angular/core';

import { collectCategories, countByStatus } from '@questionnaire/util';

import { Question } from './question.model';
import { MOCK_QUESTIONS } from './questionnaire.mock';

/**
 * Single source of truth for questionnaire data.
 *
 * Components read the signals below and never hold their own copy of the
 * list. Today the store is seeded from `MOCK_QUESTIONS`; when a backend
 * arrives, only `load()` changes — every consumer keeps working.
 */
@Injectable({
  providedIn: 'root',
})
export class QuestionnaireService {
  private readonly state = signal<Question[]>(MOCK_QUESTIONS);

  /** Read-only view the rest of the app binds to. */
  readonly questions = this.state.asReadonly();

  readonly counts = computed(() => countByStatus(this.state()));
  readonly categories = computed(() => collectCategories(this.state()));

  /**
   * TODO(api): replace with an HTTP call via `ApiService` and set the result
   * here. The signature already returns a promise so callers need no change.
   */
  async load(): Promise<void> {
    this.state.set(MOCK_QUESTIONS);
  }

  remove(id: number): void {
    this.state.update(questions => questions.filter(q => q.id !== id));
  }
}
