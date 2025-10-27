import { type FormEvent, useMemo, useState } from 'react'
import type { Task } from '../types'

export interface TaskFormProps {
	onCreate(task: Task): void
	onCancel(): void
}

export default function TaskForm(props: TaskFormProps) {
	const [title, setTitle] = useState('')
	const [description, setDescription] = useState('')
	const [assignee, setAssignee] = useState('')
	const [dueDate, setDueDate] = useState('')

	const disabled = useMemo(() => title.trim().length === 0, [title])

	function handleSubmit(e: FormEvent) {
		e.preventDefault()
		const now = new Date().toISOString()
		const task: Task = {
			id: crypto.randomUUID(),
			title: title.trim(),
			description: description.trim() || undefined,
			assignee: assignee.trim() || undefined,
			dueDate: dueDate || undefined,
			status: 'Pending',
			createdAt: now,
			updatedAt: now,
		}
		props.onCreate(task)
	}

	return (
		<form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
			<label>
				<div>Title</div>
				<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" required />
			</label>
			<label>
				<div>Description</div>
				<textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Optional details" rows={4} />
			</label>
			<label>
				<div>Assignee</div>
				<input value={assignee} onChange={(e) => setAssignee(e.target.value)} placeholder="Your name" />
			</label>
			<label>
				<div>Due date</div>
				<input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
			</label>
			<div style={{ display: 'flex', gap: 8 }}>
				<button type="submit" disabled={disabled}>Create task</button>
				<button type="button" onClick={props.onCancel}>Cancel</button>
			</div>
		</form>
	)
}