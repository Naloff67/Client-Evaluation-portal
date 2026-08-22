import { Question } from './question.model';

/**
 * Seed data for the questionnaire stub.
 *
 * TODO(api): delete this file once `QuestionnaireService` loads questions over
 * HTTP. It lives beside the service — not inside a component — so swapping in
 * a real backend is a change to one layer only.
 */
export const MOCK_QUESTIONS: Question[] = [
  { id: 1, text: 'How satisfied are you with our onboarding process?', category: 'Onboarding', type: 'rating', status: 'active', createdAt: '2026-06-01' },
  { id: 2, text: 'Did you receive adequate training for your role?', category: 'Training', type: 'yes-no', status: 'active', createdAt: '2026-06-02' },
  { id: 3, text: 'Which tools do you use most frequently in your daily work?', category: 'Tools', type: 'multiple-choice', status: 'active', createdAt: '2026-06-03' },
  { id: 4, text: 'Describe any blockers you currently face in completing your tasks.', category: 'Productivity', type: 'text', status: 'draft', createdAt: '2026-06-05' },
  { id: 5, text: 'How would you rate team communication and collaboration?', category: 'Culture', type: 'rating', status: 'active', createdAt: '2026-06-06' },
  { id: 6, text: 'Do you feel your manager provides clear expectations?', category: 'Management', type: 'yes-no', status: 'active', createdAt: '2026-06-08' },
  { id: 7, text: 'What areas would you like to develop professionally in the next 6 months?', category: 'Growth', type: 'text', status: 'draft', createdAt: '2026-06-10' },
  { id: 8, text: 'How likely are you to recommend working here to a friend?', category: 'Culture', type: 'rating', status: 'active', createdAt: '2026-06-11' },
  { id: 9, text: 'Which department best describes your primary work area?', category: 'Demographics', type: 'multiple-choice', status: 'archived', createdAt: '2026-05-15' },
  { id: 10, text: 'Are current project deadlines realistic?', category: 'Productivity', type: 'yes-no', status: 'active', createdAt: '2026-06-12' },
];
