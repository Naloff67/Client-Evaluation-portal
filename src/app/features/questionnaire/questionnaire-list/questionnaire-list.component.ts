import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Question {
  id: number;
  text: string;
  category: string;
  type: 'multiple-choice' | 'text' | 'rating' | 'yes-no';
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
}

const MOCK_QUESTIONS: Question[] = [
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

@Component({
  selector: 'app-questionnaire-list',
  imports: [FormsModule],
  templateUrl: './questionnaire-list.component.html',
})
export class QuestionnaireListComponent {
  searchQuery = signal('');
  selectedStatus = signal<'all' | 'active' | 'draft' | 'archived'>('all');
  selectedCategory = signal('all');

  questions = signal<Question[]>(MOCK_QUESTIONS);

  categories = computed(() => {
    const cats = [...new Set(MOCK_QUESTIONS.map(q => q.category))];
    return ['all', ...cats];
  });

  filteredQuestions = computed(() => {
    const query = this.searchQuery().toLowerCase();
    const status = this.selectedStatus();
    const category = this.selectedCategory();

    return this.questions().filter(q => {
      const matchesSearch = !query || q.text.toLowerCase().includes(query) || q.category.toLowerCase().includes(query);
      const matchesStatus = status === 'all' || q.status === status;
      const matchesCategory = category === 'all' || q.category === category;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  });

  counts = computed(() => ({
    total: this.questions().length,
    active: this.questions().filter(q => q.status === 'active').length,
    draft: this.questions().filter(q => q.status === 'draft').length,
    archived: this.questions().filter(q => q.status === 'archived').length,
  }));

  typeLabel(type: Question['type']): string {
    const labels: Record<Question['type'], string> = {
      'multiple-choice': 'Multiple Choice',
      'text': 'Free Text',
      'rating': 'Rating',
      'yes-no': 'Yes / No',
    };
    return labels[type];
  }

  onSearchChange(value: string) {
    this.searchQuery.set(value);
  }

  onStatusChange(value: string) {
    this.selectedStatus.set(value as 'all' | 'active' | 'draft' | 'archived');
  }

  onCategoryChange(value: string) {
    this.selectedCategory.set(value);
  }
}
