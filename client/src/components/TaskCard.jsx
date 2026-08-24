import { CalendarDays, Check, Circle, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { CATEGORY_LABELS, PRIORITY_LABELS } from '../interfaces/task';

function formatDate(value) {
  if (!value) return 'Tarih yok';
  return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short' }).format(new Date(`${value}T12:00:00`));
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  return (
    <article className={`task-card ${task.completed ? 'is-completed' : ''}`}>
      <button className="status-button" type="button" aria-label={task.completed ? 'Görevi tamamlanmadı olarak işaretle' : 'Görevi tamamlandı olarak işaretle'} onClick={() => onToggle(task.id)}>
        {task.completed ? <span className="status-icon done"><Check size={14} strokeWidth={3} /></span> : <span className="status-icon"><Circle size={16} /></span>}
      </button>
      <div className="task-copy">
        <div className="task-heading-row">
          <h3>{task.title}</h3>
          <span className={`priority-dot ${task.priority}`} title={`${PRIORITY_LABELS[task.priority]} öncelik`} />
        </div>
        <p>{task.description || 'Bu görev için açıklama eklenmedi.'}</p>
        <div className="task-meta">
          <span className={`category-pill ${task.category}`}><span className="category-mark" />{CATEGORY_LABELS[task.category]}</span>
          <span className="date-meta"><CalendarDays size={14} /> {formatDate(task.dueDate)}</span>
        </div>
      </div>
      <div className="task-actions">
        <button type="button" className="icon-button" onClick={() => onEdit(task)} aria-label="Görevi düzenle"><Pencil size={16} /></button>
        <button type="button" className="icon-button danger" onClick={() => onDelete(task.id)} aria-label="Görevi sil"><Trash2 size={16} /></button>
        <MoreHorizontal className="more-icon" size={18} />
      </div>
    </article>
  );
}
