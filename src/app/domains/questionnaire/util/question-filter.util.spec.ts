import type { Question } from '../data-access/question.model';

import { collectCategories, countByStatus, filterQuestions } from './question-filter.util';

/**
 * No TestBed, no fixture, no DI — the payoff of keeping list rules in `util`
 * instead of inside the component.
 */
describe('question-filter.util', () => {
  const questions: Question[] = [
    { id: 1, text: 'Onboarding pace?', category: 'Onboarding', type: 'rating', status: 'active', createdAt: '2026-06-01' },
    { id: 2, text: 'Training quality?', category: 'Training', type: 'yes-no', status: 'draft', createdAt: '2026-06-02' },
    { id: 3, text: 'Tooling gaps?', category: 'Tools', type: 'text', status: 'archived', createdAt: '2026-06-03' },
  ];

  const noFilters = { search: '', status: 'all' as const, category: 'all' };

  it('returns everything when no filters are applied', () => {
    expect(filterQuestions(questions, noFilters).length).toBe(3);
  });

  it('matches search against question text, case-insensitively', () => {
    const result = filterQuestions(questions, { ...noFilters, search: 'TOOLING' });
    expect(result.map(q => q.id)).toEqual([3]);
  });

  it('matches search against category as well as text', () => {
    const result = filterQuestions(questions, { ...noFilters, search: 'training' });
    expect(result.map(q => q.id)).toEqual([2]);
  });

  it('combines status and category filters', () => {
    expect(filterQuestions(questions, { ...noFilters, status: 'draft' }).map(q => q.id)).toEqual([2]);
    expect(
      filterQuestions(questions, { ...noFilters, status: 'draft', category: 'Tools' }),
    ).toEqual([]);
  });

  it('tallies questions by status', () => {
    expect(countByStatus(questions)).toEqual({ total: 3, active: 1, draft: 1, archived: 1 });
  });

  it('collects unique sorted categories behind the "all" sentinel', () => {
    expect(collectCategories(questions)).toEqual(['all', 'Onboarding', 'Tools', 'Training']);
  });
});
