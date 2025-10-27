export type TaskStatus = 'Pending' | 'Submitted' | 'Completed'

export interface Task {
	id: string
	title: string
	description?: string
	assignee?: string
	dueDate?: string // ISO date string
	status: TaskStatus
	driveFileId?: string
	driveFileUrl?: string
	createdAt: string // ISO date string
	updatedAt: string // ISO date string
}