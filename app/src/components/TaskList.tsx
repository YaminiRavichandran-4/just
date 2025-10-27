import type { Task } from '../types'

export interface TaskListProps {
	tasks: Task[]
	onSubmitToDrive(taskId: string, file?: File): void
}

export default function TaskList(props: TaskListProps) {
	if (props.tasks.length === 0) {
		return <div>No tasks yet.</div>
	}
	return (
		<div style={{ display: 'grid', gap: 8 }}>
			{props.tasks.map((task) => (
				<div key={task.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, display: 'grid', gap: 6 }}>
					<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
						<div style={{ fontWeight: 600 }}>{task.title}</div>
						<div style={{ fontSize: 12, color: '#666' }}>{task.status}</div>
					</div>
					{task.description && <div style={{ color: '#333' }}>{task.description}</div>}
					<div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 12, color: '#555' }}>
						{task.assignee && <div>Assignee: {task.assignee}</div>}
						{task.dueDate && <div>Due: {task.dueDate}</div>}
						<div>Created: {new Date(task.createdAt).toLocaleString()}</div>
					</div>
					<div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
						{task.driveFileUrl ? (
							<a href={task.driveFileUrl} target="_blank" rel="noreferrer">View submission</a>
						) : (
							<>
								<input type="file" onChange={(e) => {
									const file = e.target.files?.[0]
									if (file) props.onSubmitToDrive(task.id, file)
								}} />
								<button onClick={() => props.onSubmitToDrive(task.id)}>Submit summary to Drive</button>
							</>
						)}
					</div>
				</div>
			))}
		</div>
	)
}