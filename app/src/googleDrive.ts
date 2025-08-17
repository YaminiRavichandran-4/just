/*
	Google Drive integration helpers
	- Uses gapi for OAuth and Drive API
	- Uses Google Picker for file selection (optional)

	Setup steps required by the deployer:
	1) Create a Google Cloud project and OAuth 2.0 Client ID (Web)
	2) Add authorized JavaScript origins for your Netlify/Vercel domain and local dev
	3) Enable Google Drive API and Google Picker API
	4) Provide env vars at build-time:
		VITE_GOOGLE_CLIENT_ID
		VITE_GOOGLE_API_KEY (for Picker)
*/

export type GoogleDriveAuthState = {
	isReady: boolean
	isSignedIn: boolean
	error?: string
}

const SCOPES = [
	'https://www.googleapis.com/auth/drive.file',
]

let gapiLoaded = false
let pickerLoaded = false

export async function loadGoogleApis(): Promise<void> {
	if (gapiLoaded) return
	await new Promise<void>((resolve, reject) => {
		const script = document.createElement('script')
		script.src = 'https://apis.google.com/js/api.js'
		script.onload = () => resolve()
		script.onerror = () => reject(new Error('Failed to load gapi'))
		document.body.appendChild(script)
	})
	gapiLoaded = true
}

export async function loadPicker(): Promise<void> {
	if (pickerLoaded) return
	await new Promise<void>((resolve, reject) => {
		const script = document.createElement('script')
		script.src = 'https://apis.google.com/js/api.js?onload=__pickerInit'
		;(window as any).__pickerInit = () => resolve()
		script.onerror = () => reject(new Error('Failed to load picker'))
		document.body.appendChild(script)
	})
	pickerLoaded = true
}

function getClientId(): string {
	const id = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined
	if (!id) throw new Error('VITE_GOOGLE_CLIENT_ID missing')
	return id
}

function getApiKey(): string {
	const key = import.meta.env.VITE_GOOGLE_API_KEY as string | undefined
	if (!key) throw new Error('VITE_GOOGLE_API_KEY missing')
	return key
}

export async function initClient(): Promise<void> {
	await loadGoogleApis()
	const gapi = (window as any).gapi
	await new Promise<void>((resolve, reject) => {
		gapi.load('client:auth2', async () => {
			try {
				await gapi.client.init({
					apiKey: getApiKey(),
					clientId: getClientId(),
					discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'],
					scope: SCOPES.join(' '),
				})
				resolve()
			} catch (err) {
				reject(err)
			}
		})
	})
}

export function getAuthInstance() {
	const gapi = (window as any).gapi
	return gapi.auth2.getAuthInstance()
}

export async function signIn(): Promise<void> {
	const auth = getAuthInstance()
	await auth.signIn({ scope: SCOPES.join(' ') })
}

export async function signOut(): Promise<void> {
	const auth = getAuthInstance()
	await auth.signOut()
}

export function isSignedIn(): boolean {
	const auth = getAuthInstance()
	return auth && auth.isSignedIn.get()
}

export async function uploadTextFileToDrive(name: string, content: string): Promise<{ fileId: string, webViewLink?: string } | null> {
	const gapi = (window as any).gapi
	if (!isSignedIn()) {
		await signIn()
	}
	const boundary = 'foo_bar_baz_' + Math.random().toString(36).slice(2)
	const delimiter = `\r\n--${boundary}\r\n`
	const closeDelimiter = `\r\n--${boundary}--`
	const metadata = { name, mimeType: 'text/plain' }
	const multipartBody =
		`${delimiter}Content-Type: application/json; charset=UTF-8\r\n\r\n` +
		`${JSON.stringify(metadata)}\r\n` +
		`${delimiter}Content-Type: text/plain\r\n\r\n` +
		`${content}${closeDelimiter}`
	try {
		const response = await gapi.client.request({
			path: 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
			method: 'POST',
			headers: {
				'Content-Type': `multipart/related; boundary=${boundary}`,
			},
			body: multipartBody,
		})
		const fileId = response.result.id as string
		// Try to get a webViewLink by updating fields
		const perms = await gapi.client.drive.permissions.create({ fileId, resource: { role: 'reader', type: 'anyone' } })
		void perms
		const file = await gapi.client.drive.files.get({ fileId, fields: 'id, webViewLink, webContentLink' })
		return { fileId, webViewLink: (file.result as any).webViewLink }
	} catch (_err) {
		return null
	}
}

export async function uploadFileToDrive(file: File, name?: string): Promise<{ fileId: string, webViewLink?: string } | null> {
	const gapi = (window as any).gapi
	if (!isSignedIn()) {
		await signIn()
	}
	const boundary = 'foo_bar_baz_' + Math.random().toString(36).slice(2)
	const delimiter = `\r\n--${boundary}\r\n`
	const closeDelimiter = `\r\n--${boundary}--`
	const metadata = { name: name ?? file.name, mimeType: file.type || 'application/octet-stream' }
	const fileContent = await file.arrayBuffer()
	const uint8 = new Uint8Array(fileContent)
	let binary = ''
	for (let i = 0; i < uint8.byteLength; i++) {
		binary += String.fromCharCode(uint8[i])
	}
	const body =
		`${delimiter}Content-Type: application/json; charset=UTF-8\r\n\r\n` +
		`${JSON.stringify(metadata)}\r\n` +
		`${delimiter}Content-Type: ${metadata.mimeType}\r\n` +
		`Content-Transfer-Encoding: base64\r\n\r\n` +
		`${btoa(binary)}${closeDelimiter}`
	try {
		const response = await gapi.client.request({
			path: 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
			method: 'POST',
			headers: {
				'Content-Type': `multipart/related; boundary=${boundary}`,
			},
			body,
		})
		const fileId = response.result.id as string
		const perms = await gapi.client.drive.permissions.create({ fileId, resource: { role: 'reader', type: 'anyone' } })
		void perms
		const fileRes = await gapi.client.drive.files.get({ fileId, fields: 'id, webViewLink' })
		return { fileId, webViewLink: (fileRes.result as any).webViewLink }
	} catch (_err) {
		return null
	}
}