import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { StatCardComponent } from '@shared/ui';

import {
  Question,
  QuestionFilters,
  QuestionStatusFilter,
  QuestionnaireService,
} from '@questionnaire/data-access';
import { QuestionCardComponent } from '@questionnaire/ui';
import { filterQuestions } from '@questionnaire/util';

/**
 * Routed (smart) component for the question list.
 *
 * Owns only view state — the search box and the two dropdowns. The data comes
 * from `data-access`, the filtering rules from `util`, and every pixel from
 * `ui`/`shared/ui`.
 */
@Component({
  selector: 'app-questionnaire-list',
  imports: [FormsModule, StatCardComponent, QuestionCardComponent],
  templateUrl: './questionnaire-list.component.html',
})
export class QuestionnaireListComponent {
  private readonly questionnaire = inject(QuestionnaireService);

  /** View state, local to this screen. */
  searchQuery = signal('');
  selectedStatus = signal<QuestionStatusFilter>('all');
  selectedCategory = signal('all');

  /** Domain state, owned by the service. */
  readonly counts = this.questionnaire.counts;
  readonly categories = this.questionnaire.categories;

  private readonly filters = computed<QuestionFilters>(() => ({
    search: this.searchQuery(),
    status: this.selectedStatus(),
    category: this.selectedCategory(),
  }));

  readonly filteredQuestions = computed(() =>
    filterQuestions(this.questionnaire.questions(), this.filters()),
  );

  onSearchChange(value: string) {
    this.searchQuery.set(value);
  }

  onStatusChange(value: string) {
    this.selectedStatus.set(value as QuestionStatusFilter);
  }

  onCategoryChange(value: string) {
    this.selectedCategory.set(value);
  }

  onEdit(question: Question) {
    // TODO(questionnaire): route to the edit screen once it exists.
    console.log('edit', question.id);
  }

  onRemove(question: Question) {
    this.questionnaire.remove(question.id);
  }
}
