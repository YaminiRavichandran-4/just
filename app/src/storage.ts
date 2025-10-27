import type { Task } from './types'

const STORAGE_KEY = 'tasks'

export function loadTasks(): Task[] {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (!raw) return []
		const parsed: Task[] = JSON.parse(raw)
		return parsed
	} catch (_err) {
		return []
	}
}

export function saveTasks(tasks: Task[]): void {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}