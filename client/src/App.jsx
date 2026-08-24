import { useEffect, useMemo, useState } from 'react';
import { BarChart3, Bell, CheckCircle2, ClipboardList, Filter, LayoutGrid, ListFilter, Plus, Search, Sparkles, Target, Trash2, X } from 'lucide-react';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import { CATEGORY_LABELS, createTaskId } from './interfaces/task';
import { loadTasks, saveTasks } from './lib/storage';
import './index.css';

const filters = [{ key: 'all', label: 'Tüm görevler' }, { key: 'active', label: 'Devam eden' }, { key: 'completed', label: 'Tamamlanan' }];

function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [activeFilter, setActiveFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => saveTasks(tasks), [tasks]);
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'active' && !task.completed) || (activeFilter === 'completed' && task.completed);
    const matchesCategory = categoryFilter === 'all' || task.category === categoryFilter;
    const normalizedQuery = query.toLocaleLowerCase('tr-TR').trim();
    const matchesQuery = !normalizedQuery || `${task.title} ${task.description}`.toLocaleLowerCase('tr-TR').includes(normalizedQuery);
    return matchesFilter && matchesCategory && matchesQuery;
  }), [tasks, activeFilter, categoryFilter, query]);

  function showToast(message) { setToast(message); }

  function openCreateForm() { setEditingTask(null); setIsFormOpen(true); }
  function openEditForm(task) { setEditingTask(task); setIsFormOpen(true); }

  function handleSubmit(form) {
    if (editingTask) {
      setTasks((current) => current.map((task) => task.id === editingTask.id ? { ...task, ...form } : task));
      showToast('Görev başarıyla güncellendi.');
    } else {
      setTasks((current) => [{ ...form, id: createTaskId(), completed: false, createdAt: new Date().toISOString() }, ...current]);
      showToast('Yeni görev kutuya eklendi.');
    }
    setIsFormOpen(false);
    setEditingTask(null);
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
    showToast('Görev silindi.');
  }

  function clearCompleted() {
    if (!completedCount) return;
    setTasks((current) => current.filter((task) => !task.completed));
    showToast('Tamamlanan görevler temizlendi.');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><Sparkles size={19} /></span><span>görev<span className="brand-accent">kutusu</span></span></div>
        <div className="sidebar-section-label">Çalışma alanı</div>
        <nav className="side-nav" aria-label="Ana menü">
          <button className="nav-item active" type="button"><LayoutGrid size={18} /> Genel görünüm <span className="nav-count">{tasks.length}</span></button>
          <button className="nav-item" type="button" onClick={() => { setActiveFilter('active'); setCategoryFilter('all'); }}><Target size={18} /> Bugün <span className="nav-count soft">{activeCount}</span></button>
          <button className="nav-item" type="button" onClick={() => setActiveFilter('completed')}><CheckCircle2 size={18} /> Tamamlananlar</button>
        </nav>
        <div className="sidebar-section-label category-label">Kategoriler</div>
        <div className="category-nav">
          {Object.entries(CATEGORY_LABELS).map(([key, label]) => <button key={key} type="button" className="category-nav-item" onClick={() => { setCategoryFilter(key); setActiveFilter('all'); }}><span className={`mini-dot ${key}`} /> {label}<span className="category-total">{tasks.filter((task) => task.category === key).length}</span></button>)}
        </div>
        <div className="sidebar-bottom"><div className="mini-progress"><div className="mini-progress-top"><span>Haftalık hedef</span><strong>{progress}%</strong></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><small>İyi gidiyorsun, devam et.</small></div><div className="profile"><div className="avatar">AD</div><div><strong>Ayşe Demir</strong><small>Üretkenlik alanı</small></div><MoreDots /></div></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumb"><span>Çalışma alanı</span><span className="slash">/</span><strong>Genel görünüm</strong></div><div className="topbar-actions"><button className="round-icon" type="button" aria-label="Bildirimler"><Bell size={18} /><span className="notification-dot" /></button><div className="date-stamp">24 Ağustos 2026 <span className="date-line" /></div></div></header>
        <div className="content-wrap">
          <section className="welcome-row"><div><p className="overline"><span className="overline-line" /> PAZARTESİ, 24 AĞUSTOS</p><h1>Merhaba, Ayşe<span className="headline-dot">.</span></h1><p className="welcome-copy">Bugün için odaklanmaya hazır mısın? Küçük adımlar, büyük ilerlemeler yaratır.</p></div><button className="primary-button add-button" type="button" onClick={openCreateForm}><Plus size={18} /> Yeni görev <span className="shortcut">N</span></button></section>

          <section className="stats-grid" aria-label="Görev istatistikleri"><StatCard icon={<ClipboardList size={19} />} label="Toplam görev" value={tasks.length} note="Bu çalışma alanında" tone="purple" /><StatCard icon={<Target size={19} />} label="Devam eden" value={activeCount} note="Odaklanma zamanı" tone="blue" /><StatCard icon={<CheckCircle2 size={19} />} label="Tamamlanan" value={completedCount} note={tasks.length ? `Toplamın %${progress}'i` : 'Henüz tamamlanan yok'} tone="green" /><StatCard icon={<BarChart3 size={19} />} label="Haftalık başarı" value={`${progress}%`} note="Hedefine çok yakınsın" tone="orange" /></section>

          <section className="task-section"><div className="section-heading"><div><h2>Görevlerin <span className="task-count">{visibleTasks.length}</span></h2><p>Planlarını düzenle, ilerlemeni takip et.</p></div><button className="clear-button" type="button" onClick={clearCompleted} disabled={!completedCount}><Trash2 size={15} /> Tamamlananları temizle</button></div>
            <div className="toolbar"><div className="filter-tabs">{filters.map((filter) => <button key={filter.key} type="button" className={activeFilter === filter.key ? 'filter-tab selected' : 'filter-tab'} onClick={() => setActiveFilter(filter.key)}>{filter.label}{filter.key === 'active' && <span className="tab-count">{activeCount}</span>}</button>)}</div><div className="toolbar-right"><div className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Görevlerde ara..." aria-label="Görevlerde ara" />{query && <button type="button" onClick={() => setQuery('')} aria-label="Aramayı temizle"><X size={14} /></button>}</div><select className="category-select" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} aria-label="Kategori filtresi"><option value="all">Tüm kategoriler</option>{Object.entries(CATEGORY_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select><button type="button" className="filter-button" aria-label="Filtrele"><Filter size={16} /></button><button type="button" className="view-button active" aria-label="Liste görünümü"><ListFilter size={16} /></button></div></div>
            <div className="task-list">{visibleTasks.length ? visibleTasks.map((task) => <TaskCard key={task.id} task={task} onToggle={toggleTask} onEdit={openEditForm} onDelete={deleteTask} />) : <EmptyState onCreate={openCreateForm} />}</div>
          </section>
          <footer className="page-footer"><span><span className="footer-spark">✦</span> GörevKutusu ile daha sakin, daha üretken.</span><span>Verilerin cihazında saklanır · LocalStorage</span></footer>
        </div>
      </main>
      <TaskForm open={isFormOpen} task={editingTask} onClose={() => { setIsFormOpen(false); setEditingTask(null); }} onSubmit={handleSubmit} />
      {toast && <div className="toast"><CheckCircle2 size={17} /> {toast}</div>}
    </div>
  );
}

function StatCard({ icon, label, value, note, tone }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-copy"><span>{label}</span><strong>{value}</strong><small>{note}</small></div></div>; }
function EmptyState({ onCreate }) { return <div className="empty-state"><div className="empty-icon"><ClipboardList size={25} /></div><h3>Bu filtrede görev yok</h3><p>Yeni bir görev ekleyerek planını oluşturmaya başlayabilirsin.</p><button type="button" className="secondary-button" onClick={onCreate}><Plus size={16} /> Görev ekle</button></div>; }
function MoreDots() { return <span className="profile-dots"><span /><span /><span /></span>; }

export default App;
