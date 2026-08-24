import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CATEGORY_LABELS, PRIORITY_LABELS } from '../interfaces/task';

const emptyForm = { title: '', description: '', category: 'work', priority: 'medium', dueDate: '' };

export default function TaskForm({ open, task, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (open) {
      setForm(task ? {
        title: task.title,
        description: task.description,
        category: task.category,
        priority: task.priority,
        dueDate: task.dueDate,
      } : emptyForm);
    }
  }, [open, task]);

  if (!open) return null;

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({ ...form, title: form.title.trim(), description: form.description.trim() });
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="task-modal-title">
        <div className="modal-header">
          <div>
            <span className="eyebrow">Görev kutusu</span>
            <h2 id="task-modal-title">{task ? 'Görevi güncelle' : 'Yeni görev ekle'}</h2>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Pencereyi kapat"><X size={18} /></button>
        </div>
        <form onSubmit={submit}>
          <label>Görev adı <input name="title" value={form.title} onChange={updateField} placeholder="Örn. Haftalık planı hazırla" autoFocus required /></label>
          <label>Açıklama <textarea name="description" value={form.description} onChange={updateField} placeholder="Görevle ilgili kısa bir not..." rows="3" /></label>
          <div className="form-grid">
            <label>Kategori
              <select name="category" value={form.category} onChange={updateField}>{Object.entries(CATEGORY_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
            </label>
            <label>Öncelik
              <select name="priority" value={form.priority} onChange={updateField}>{Object.entries(PRIORITY_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
            </label>
          </div>
          <label>Son tarih <input type="date" name="dueDate" value={form.dueDate} onChange={updateField} /></label>
          <div className="modal-footer"><button className="secondary-button" type="button" onClick={onClose}>Vazgeç</button><button className="primary-button" type="submit">{task ? 'Değişiklikleri kaydet' : 'Görevi ekle'}</button></div>
        </form>
      </div>
    </div>
  );
}
