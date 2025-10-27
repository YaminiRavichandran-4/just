# Curriculum Progress Dashboard

This is a Vite + React + TypeScript app with a dynamic task list and Google Drive integration for task submissions.

## Features
- New Task button opens a form to create tasks
- Tasks persist in localStorage
- Submit a task to Google Drive as a text file
- View the Drive link after upload
- Google Sign-In/Out

## Local development

```bash
npm install
npm run dev
```

Create a `.env` file (or set environment variables) with:

```
VITE_GOOGLE_CLIENT_ID=your_oauth_client_id.apps.googleusercontent.com
VITE_GOOGLE_API_KEY=your_public_api_key
```

In Google Cloud Console:
- Enable APIs: Drive API, Picker API
- Create OAuth 2.0 Client ID (Web) and set Authorized JavaScript origins for local dev (e.g., http://localhost:5173) and your production domain

## Deploy (Netlify)
- Add the above env vars in your Netlify site settings (Build & deploy → Environment)
- Re-deploy the site

## Notes
- This demo uploads a simple text file representation of the task. Update `uploadTextFileToDrive` if you need a different format or to upload blobs.
