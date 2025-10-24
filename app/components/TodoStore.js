'use client';
export function loadTodos() {
  const raw = localStorage.getItem('todos');
  return raw ? JSON.parse(raw) : [];
}
export function saveTodos(list) {
  localStorage.setItem('todos', JSON.stringify(list));
}
