import { starterTasks } from '../interfaces/task';

const STORAGE_KEY = 'gorevkutusu-tasks';

export function loadTasks() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (error) {
    console.warn('Görevler okunamadı:', error);
  }
  return starterTasks;
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn('Görevler kaydedilemedi:', error);
  }
}

export function clearTasks() {
  window.localStorage.removeItem(STORAGE_KEY);
}
