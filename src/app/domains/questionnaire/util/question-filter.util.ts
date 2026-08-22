import type {
  Question,
  QuestionCounts,
  QuestionFilters,
} from '../data-access/question.model';

/**
 * Pure list operations for questions.
 *
 * Extracted out of the list component so the filtering rules can be unit
 * tested without a TestBed, and reused by any future screen (export, report,
 * bulk-edit) that needs the same semantics.
 */

/** Case-insensitive match against a question's text or category. */
export function matchesSearch(question: Question, search: string): boolean {
  const query = search.trim().toLowerCase();
  if (!query) {
    return true;
  }

  return (
    question.text.toLowerCase().includes(query) ||
    question.category.toLowerCase().includes(query)
  );
}

export function filterQuestions(
  questions: readonly Question[],
  { search, status, category }: QuestionFilters,
): Question[] {
  return questions.filter(
    question =>
      matchesSearch(question, search) &&
      (status === 'all' || question.status === status) &&
      (category === 'all' || question.category === category),
  );
}

export function countByStatus(questions: readonly Question[]): QuestionCounts {
  return {
    total: questions.length,
    active: questions.filter(q => q.status === 'active').length,
    draft: questions.filter(q => q.status === 'draft').length,
    archived: questions.filter(q => q.status === 'archived').length,
  };
}

/** Unique categories, sorted, with the `all` sentinel first. */
export function collectCategories(questions: readonly Question[]): string[] {
  const unique = [...new Set(questions.map(q => q.category))].sort();
  return ['all', ...unique];
}
