export const PRIORITY_LABELS = {
  high: 'Yüksek',
  medium: 'Orta',
  low: 'Düşük',
};

export const CATEGORY_LABELS = {
  work: 'İş',
  personal: 'Kişisel',
  learning: 'Öğrenme',
};

export const starterTasks = [
  {
    id: 'starter-1',
    title: 'Proje sunumunu hazırla',
    description: 'GörevKutusu projesinin son sunum slaytlarını gözden geçir.',
    category: 'work',
    priority: 'high',
    dueDate: '2026-08-26',
    completed: false,
    createdAt: '2026-08-20T09:00:00.000Z',
  },
  {
    id: 'starter-2',
    title: 'React bileşenlerini tekrar et',
    description: 'Props, state ve lifecycle konularını kısa notlarla pekiştir.',
    category: 'learning',
    priority: 'medium',
    dueDate: '2026-08-28',
    completed: false,
    createdAt: '2026-08-21T09:00:00.000Z',
  },
  {
    id: 'starter-3',
    title: 'Haftalık alışveriş listesi',
    description: 'Mutfak ihtiyaçlarını kontrol edip listeyi tamamla.',
    category: 'personal',
    priority: 'low',
    dueDate: '2026-08-24',
    completed: true,
    createdAt: '2026-08-22T09:00:00.000Z',
  },
];

export function createTaskId() {
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
