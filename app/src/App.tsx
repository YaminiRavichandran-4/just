import { useEffect, useMemo, useState } from 'react'
import './App.css'
import type { Task } from './types'
import { loadTasks, saveTasks } from './storage'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import { initClient, uploadTextFileToDrive, isSignedIn, signIn, signOut, uploadFileToDrive } from './googleDrive'

function App() {
	const [tasks, setTasks] = useState<Task[]>([])
	const [showForm, setShowForm] = useState(false)
	const [authReady, setAuthReady] = useState(false)
	const [authSignedIn, setAuthSignedIn] = useState(false)
	const [busy, setBusy] = useState(false)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		setTasks(loadTasks())
	}, [])

	useEffect(() => {
		saveTasks(tasks)
	}, [tasks])

	useEffect(() => {
		(async () => {
			try {
				await initClient()
				setAuthReady(true)
				setAuthSignedIn(isSignedIn())
			} catch (err: any) {
				setError(err?.message || 'Failed to initialize Google Drive')
			}
		})()
	}, [])

	const pendingCount = useMemo(() => tasks.filter(t => t.status === 'Pending').length, [tasks])
	const submittedCount = useMemo(() => tasks.filter(t => t.status === 'Submitted').length, [tasks])
	const completedCount = useMemo(() => tasks.filter(t => t.status === 'Completed').length, [tasks])

	function handleCreate(task: Task) {
		setTasks(prev => [task, ...prev])
		setShowForm(false)
	}

	async function handleSubmitToDrive(taskId: string, file?: File) {
		const task = tasks.find(t => t.id === taskId)
		if (!task) return
		setBusy(true)
		setError(null)
		let result: { fileId: string, webViewLink?: string } | null = null
		if (file) {
			result = await uploadFileToDrive(file, `${task.title}-${file.name}`)
		} else {
			const content = `Title: ${task.title}\nDescription: ${task.description ?? ''}\nAssignee: ${task.assignee ?? ''}\nDue: ${task.dueDate ?? ''}\nCreated: ${new Date(task.createdAt).toLocaleString()}`
			result = await uploadTextFileToDrive(`${task.title}.txt`, content)
		}
		if (result) {
			setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Submitted', driveFileId: result.fileId, driveFileUrl: result.webViewLink, updatedAt: new Date().toISOString() } : t))
		} else {
			setError('Failed to upload to Google Drive')
		}
		setBusy(false)
	}

	async function handleSignIn() {
		setBusy(true)
		setError(null)
		try {
			await signIn()
			setAuthSignedIn(true)
		} catch (err: any) {
			setError(err?.message || 'Sign-in failed')
		} finally {
			setBusy(false)
		}
	}

	async function handleSignOut() {
		setBusy(true)
		setError(null)
		try {
			await signOut()
			setAuthSignedIn(false)
		} catch (err: any) {
			setError(err?.message || 'Sign-out failed')
		} finally {
			setBusy(false)
		}
	}

	return (
		<div style={{ padding: 24, display: 'grid', gap: 16 }}>
			<h1>Curriculum Progress Dashboard</h1>
			<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
				<button onClick={() => setShowForm(true)}>New Task</button>
				{authReady && (
					<div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
						<div style={{ fontSize: 12 }}>{authSignedIn ? 'Signed in to Google' : 'Not signed in'}</div>
						{authSignedIn ? (
							<button onClick={handleSignOut} disabled={busy}>Sign out</button>
						) : (
							<button onClick={handleSignIn} disabled={busy}>Sign in with Google</button>
						)}
					</div>
				)}
			</div>
			{error && <div style={{ color: 'crimson' }}>{error}</div>}
			<div style={{ display: 'flex', gap: 16 }}>
				<div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>Pending: {pendingCount}</div>
				<div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>Submitted: {submittedCount}</div>
				<div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>Completed: {completedCount}</div>
			</div>
			{showForm && (
				<div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
					<h3>New Task</h3>
					<TaskForm onCreate={handleCreate} onCancel={() => setShowForm(false)} />
				</div>
			)}
			<div>
				<h2>Tasks</h2>
				<TaskList tasks={tasks} onSubmitToDrive={handleSubmitToDrive} />
			</div>
		</div>
	)
}

export default App
