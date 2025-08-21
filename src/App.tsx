import React, { useRef, useState } from 'react';
import { CheckCircle, AlertCircle, XCircle, Filter, User, ExternalLink, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'incomplete' | 'under-evaluation' | 'completed';
  completedTime?: string;
  estimatedDuration: number; // in hours
  submissionLink?: string;
  driveFileId?: string;
}

interface Profile {
  fullName: string;
  email: string;
  phone: string;
  course: 'beginner' | 'advanced';
}

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Write a script that takes user input and performs basic mini projects (e.g., calculator or text analysis). and leet code problems like Two Sum, Palindrome, FizzBuzz',
    description: 'Develop interactive scripts with user input handling and solve fundamental coding problems',
    date: '2025-01-15',
    status: 'completed',
    completedTime: '2025-01-15T16:00:00Z',
    estimatedDuration: 6,
    submissionLink: 'https://drive.google.com/file/d/1abc123/view'
  },
  {
    id: '2',
    title: 'Design a database for storing user data and run sample CRUD queries and leetcode problems like Rising Temperature , Nth Highest Salary, Second Highest Salary, Big Countries.',
    description: 'Create database schemas and practice SQL queries with real-world scenarios',
    date: '2025-01-18',
    status: 'under-evaluation',
    estimatedDuration: 8,
    submissionLink: 'https://drive.google.com/file/d/2def456/view'
  },
  {
    id: '3',
    title: 'List 5 AI tools and write a summary of how each can be used in a product and build a simple use case using 11labs and chatterbox.',
    description: 'Research AI tools and implement practical use cases with voice and chat technologies',
    date: '2025-01-22',
    status: 'incomplete',
    estimatedDuration: 5
  },
  {
    id: '4',
    title: 'Complete module 1(Transformer models) in the hugging face llm course',
    description: 'Learn about transformer architecture and complete hands-on exercises',
    date: '2025-01-25',
    status: 'incomplete',
    estimatedDuration: 4
  },
  {
    id: '5',
    title: 'Explore different types of generative models and their outputs.',
    description: 'Study various generative AI models and analyze their capabilities and outputs',
    date: '2025-01-28',
    status: 'completed',
    completedTime: '2025-01-28T18:00:00Z',
    estimatedDuration: 3,
    submissionLink: 'https://drive.google.com/file/d/3ghi789/view'
  },
  {
    id: '6',
    title: 'Create zero-shot, few-shot, and chain-of-thought prompts for a chatbot.',
    description: 'Design and implement different prompting strategies for AI chatbot interactions',
    date: '2025-02-01',
    status: 'incomplete',
    estimatedDuration: 4
  },
  {
    id: '7',
    title: 'Put the concepts into practice. Write a Python script that reads data from a CSV file, performs some basic cleaning, and loads it into SQLite or Postgres. If time allows, explore a second hands-on project like building a Twitter data pipeline.',
    description: 'Implement data processing pipelines with Python and database integration',
    date: '2025-02-04',
    status: 'incomplete',
    estimatedDuration: 8
  },
  {
    id: '8',
    title: 'Implement simple password hashing in Python using bcrypt.',
    description: 'Learn security best practices by implementing password hashing mechanisms',
    date: '2025-02-07',
    status: 'incomplete',
    estimatedDuration: 2
  },
  {
    id: '9',
    title: 'Create a blog with SSR/SSG and dynamic API routes.',
    description: 'Build a modern blog application with server-side rendering and API integration',
    date: '2025-02-10',
    status: 'incomplete',
    estimatedDuration: 10
  },
  {
    id: '10',
    title: 'Display a greeting message fetched from OpenAI API.',
    description: 'Integrate OpenAI API to display dynamic content in web applications',
    date: '2025-02-13',
    status: 'incomplete',
    estimatedDuration: 3
  },
  {
    id: '11',
    title: 'Build a static FAQ bot with OpenAI and LangChain.',
    description: 'Create an intelligent FAQ system using AI frameworks and natural language processing',
    date: '2025-02-16',
    status: 'incomplete',
    estimatedDuration: 6
  },
  {
    id: '12',
    title: 'Implement chains and agents using LangChain.',
    description: 'Build complex AI workflows with chained operations and autonomous agents',
    date: '2025-02-19',
    status: 'incomplete',
    estimatedDuration: 7
  },
  {
    id: '13',
    title: 'Generate OpenAI embeddings, index in Pinecone, and perform search.',
    description: 'Implement vector search capabilities using embeddings and vector databases',
    date: '2025-02-22',
    status: 'incomplete',
    estimatedDuration: 5
  },
  {
    id: '14',
    title: 'Ingest PDF/Text into Pinecone and update LangChain QA system dynamically.',
    description: 'Build dynamic document ingestion and question-answering systems',
    date: '2025-02-25',
    status: 'incomplete',
    estimatedDuration: 8
  },
  {
    id: '15',
    title: 'Using neo4j Implement a graph RAG system',
    description: 'Create retrieval-augmented generation systems using graph databases',
    date: '2025-02-28',
    status: 'incomplete',
    estimatedDuration: 9
  },
  {
    id: '16',
    title: 'Retrieve documents from Pinecone and answer using LLM.',
    description: 'Implement document retrieval and LLM-based answer generation',
    date: '2025-03-03',
    status: 'incomplete',
    estimatedDuration: 6
  },
  {
    id: '17',
    title: 'Add LangChain memory for context-aware responses.',
    description: 'Enhance AI systems with memory capabilities for contextual conversations',
    date: '2025-03-06',
    status: 'incomplete',
    estimatedDuration: 5
  },
  {
    id: '18',
    title: 'Load and test a fine-tuned model or mock one with prompt tricks using the unsloth platform',
    description: 'Work with fine-tuned models and advanced prompting techniques',
    date: '2025-03-09',
    status: 'incomplete',
    estimatedDuration: 7
  },
  {
    id: '19',
    title: 'Create a prompt chain and a template library to be reused in LangChain.',
    description: 'Build reusable prompt templates and chaining systems for AI applications',
    date: '2025-03-12',
    status: 'incomplete',
    estimatedDuration: 4
  },
  {
    id: '20',
    title: 'Create a flow: user query → LLM → API call → return value.',
    description: 'Implement end-to-end AI-powered API workflows with external integrations',
    date: '2025-03-15',
    status: 'incomplete',
    estimatedDuration: 6
  },
  {
    id: '21',
    title: 'Implement a chat UI that updates via WebSocket/SSE.',
    description: 'Build real-time chat interfaces with live updates and streaming responses',
    date: '2025-03-18',
    status: 'incomplete',
    estimatedDuration: 8
  },
  {
    id: '22',
    title: 'Secure your AI endpoints with authentication middleware.',
    description: 'Implement security measures and authentication for AI API endpoints',
    date: '2025-03-21',
    status: 'incomplete',
    estimatedDuration: 4
  },
  {
    id: '23',
    title: 'Set up MCP with a LangChain agent and test with a context-aware task.',
    description: 'Configure Model Context Protocol for advanced AI agent interactions',
    date: '2025-03-24',
    status: 'incomplete',
    estimatedDuration: 6
  },
  {
    id: '24',
    title: 'Write Dockerfile for your AI app, build and run using docker-compose.',
    description: 'Containerize AI applications and manage deployment with Docker',
    date: '2025-03-27',
    status: 'incomplete',
    estimatedDuration: 5
  },
  {
    id: '25',
    title: 'Push your app to GitHub and deploy to Vercel or Railway.',
    description: 'Deploy AI applications to cloud platforms with CI/CD integration',
    date: '2025-03-30',
    status: 'incomplete',
    estimatedDuration: 3
  },
  {
    id: '26',
    title: 'Add logs to all API calls and analyze them using Vercel dashboard.',
    description: 'Implement comprehensive logging and monitoring for AI applications',
    date: '2025-04-02',
    status: 'incomplete',
    estimatedDuration: 4
  },
  {
    id: '27',
    title: 'Test for various queries, add error handling and UI refinements.',
    description: 'Enhance application robustness with testing and error handling',
    date: '2025-04-05',
    status: 'incomplete',
    estimatedDuration: 6
  },
  {
    id: '28',
    title: 'Choose a real-world use case (e.g., internal document QA bot), define dataset, sketch the UI, and break tasks into subtasks.',
    description: 'Plan and design a comprehensive AI project with real-world applications',
    date: '2025-04-08',
    status: 'incomplete',
    estimatedDuration: 5
  },
  {
    id: '29',
    title: 'Implement backend endpoints, LangChain pipelines, and initial UI setup.',
    description: 'Develop the core infrastructure for the final AI project',
    date: '2025-04-11',
    status: 'incomplete',
    estimatedDuration: 12
  },
  {
    id: '30',
    title: 'Connect vector store, complete chat logic, and design dashboard UI.',
    description: 'Integrate all components and create a polished user interface',
    date: '2025-04-14',
    status: 'incomplete',
    estimatedDuration: 10
  },
  {
    id: '31',
    title: 'Prepare demo, deployment link, documentation (README), and present your project.',
    description: 'Finalize project documentation and prepare comprehensive presentation',
    date: '2025-04-17',
    status: 'incomplete',
    estimatedDuration: 4
  }
];

function App() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showProfileDetails, setShowProfileDetails] = useState(false);
  const loadProfile = (): Profile => {
    try {
      const raw = localStorage.getItem('profile');
      if (raw) return JSON.parse(raw) as Profile;
    } catch {}
    return {
      fullName: 'John Doe',
      email: 'john.doe@company.com',
      phone: '+1 555-0100',
      course: 'beginner'
    };
  };
  const [profile] = useState<Profile>(loadProfile());
  const navigate = useNavigate();

  const resourcesByTaskId: Record<string, string[]> = {
    '1': ['https://www.youtube.com/watch?v=rfscVS0vtbw'],
    '2': ['https://www.youtube.com/live/AA7i2GcTGwU?si=OcBr6GN4HXIt4vQh'],
    '3': ['https://youtu.be/faezjTHA5SU?si=93U7QQx2jrSJyK1i'],
    '4': ['https://huggingface.co/learn/llm-course/chapter1/1'],
    '5': ['https://www.youtube.com/live/WpIfAeCIFc0?si=My7iyxNfDDwRDn83'],
    '6': ['https://youtu.be/_ZvnD73m40o?si=oHbUR7XFK3F_hyEh'],
    '7': ['https://youtu.be/PHsC_t0j1dU?si=KWq4T5kj0_w_szYQ','https://www.datacamp.com/courses/introduction-to-data-security?utm_source=chatgpt.com'],
    '8': ['https://niccs.cisa.gov/education-training/catalog/cybrary/data-security-basics','https://www.geeksforgeeks.org/data-security/'],
    '9': ['https://youtu.be/ZVnjOPwW4ZA?si=F2Pi3yJ68BtK_5uq'],
    '10': [],
    '11': ['https://youtu.be/yF9kGESAi3M?si=pXPwSBZizFs7xnI5','https://python.langchain.com/docs/tutorials/?utm_source=chatgpt.com'],
    '12': [],
    '13': ['https://youtu.be/erUfLIi9OFM?si=wPwybABzYmdEDtns','https://docs.pinecone.io/guides/get-started/quickstart'],
    '14': [],
    '15': ['https://youtu.be/hsOJhs3_UCM?si=dW2hkKlS34qw7Uev'],
    '16': [],
    '17': [],
    '18': ['https://youtu.be/iOdFUJiB0Zc?si=MqH-hE7kiwCQ3Gmz'],
    '19': [],
    '20': ['https://www.a2aprotocol.org/','https://www.a2aprotocol.net/docs'],
    '21': [],
    '22': [],
    '23': ['https://openai.com/blog/model-context-protocol','https://modelcontextprotocol.info/docs/tutorials/','https://python.langchain.com/docs/integrations/mcp/'],
    '24': ['https://www.youtube.com/watch?v=fqMOX6JJhGo','https://www.youtube.com/watch?v=6u7T7BzYgUQ'],
    '25': ['https://vercel.com/docs/concepts/projects/overview','https://www.youtube.com/watch?v=nVjHjW4g9kY'],
    '26': ['https://www.youtube.com/watch?v=-ARI4Cz-awo','https://vercel.com/docs/observability/logs'],
    '27': [],
    '28': [],
    '29': [],
    '30': [],
    '31': []
  };
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    date: '',
    status: 'incomplete' as Task['status'],
    estimatedDuration: 1,
    submissionLink: ''
  });
  const [uploadingTaskId, setUploadingTaskId] = useState<string | null>(null);
  const googleScriptLoadingRef = useRef<Promise<void> | null>(null);
  const tokenClientRef = useRef<any>(null);
  const GOOGLE_CLIENT_ID = (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID as string | undefined;

  const filteredTasks = tasks.filter(task => 
    statusFilter === 'all' || task.status === statusFilter
  );

  const getWeekKeyAndLabel = (taskId: string): { key: string; label: string } => {
    const id = parseInt(taskId, 10);
    if (id >= 1 && id <= 11) return { key: 'week-1', label: 'Week 1 (Days 1–11): Foundations of Programming, SQL & AI Tools' };
    if (id >= 12 && id <= 17) return { key: 'week-2', label: 'Week 2 (Days 12–17): Project Setup, LangChain & Pinecone' };
    if (id >= 18 && id <= 25) return { key: 'week-3', label: 'Week 3 (Days 18–25): RAG, Advanced Prompting, and Real Use Cases' };
    return { key: 'week-4', label: 'Week 4 (Days 26–34): Advanced Integrations, Deployment, MCP, and Final Project' };
  };

  const groupedByWeek = (() => {
    const order = ['week-1', 'week-2', 'week-3', 'week-4'];
    const labelByKey: Record<string, string> = {
      'week-1': 'Week 1 (Days 1–11): Foundations of Programming, SQL & AI Tools',
      'week-2': 'Week 2 (Days 12–17): Project Setup, LangChain & Pinecone',
      'week-3': 'Week 3 (Days 18–25): RAG, Advanced Prompting, and Real Use Cases',
      'week-4': 'Week 4 (Days 26–34): Advanced Integrations, Deployment, MCP, and Final Project'
    };
    const map: Record<string, Task[]> = { 'week-1': [], 'week-2': [], 'week-3': [], 'week-4': [] };
    for (const t of filteredTasks) {
      const wk = getWeekKeyAndLabel(t.id).key;
      map[wk].push(t);
    }
    return order
      .filter(key => map[key].length > 0)
      .map(key => ({ key, label: labelByKey[key], tasks: map[key] }));
  })();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'under-evaluation':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default:
        return <XCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-700 bg-green-100 border-green-200';
      case 'under-evaluation':
        return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      default:
        return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const totalTasks = tasks.length;
  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const percentComplete = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const handleStatusChange = (taskId: string, nextStatus: Task['status']) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== taskId) return t;
      const wasCompleted = t.status === 'completed';
      const willBeCompleted = nextStatus === 'completed';
      return {
        ...t,
        status: nextStatus,
        completedTime: willBeCompleted ? (t.completedTime || new Date().toISOString()) : undefined
      };
    }));
  };

  const loadGoogleScript = (): Promise<void> => {
    if ((window as any).google?.accounts?.oauth2) return Promise.resolve();
    if (googleScriptLoadingRef.current) return googleScriptLoadingRef.current;
    googleScriptLoadingRef.current = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google script'));
      document.head.appendChild(script);
    });
    return googleScriptLoadingRef.current;
  };

  const ensureTokenClient = async (): Promise<void> => {
    if (!GOOGLE_CLIENT_ID) throw new Error('Missing VITE_GOOGLE_CLIENT_ID');
    await loadGoogleScript();
    if (!tokenClientRef.current) {
      tokenClientRef.current = (window as any).google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: 'https://www.googleapis.com/auth/drive.file',
        callback: () => {}
      });
    }
  };

  const getAccessToken = async (): Promise<string> => {
    await ensureTokenClient();
    return new Promise((resolve, reject) => {
      try {
        tokenClientRef.current.callback = (resp: any) => {
          if (resp && resp.access_token) resolve(resp.access_token);
          else reject(new Error('No access token'));
        };
        tokenClientRef.current.requestAccessToken({ prompt: '' });
      } catch (err) {
        reject(err);
      }
    });
  };

  const uploadFileToDrive = async (file: File, accessToken: string) => {
    const metadata = { name: file.name, mimeType: file.type || 'application/octet-stream' };
    const form = new FormData();
    form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
    form.append('file', file);

    const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`
      },
      body: form
    });
    if (!res.ok) throw new Error('Upload failed');
    return res.json();
  };

  const handleFileUpload = async (taskId: string, file: File | null | undefined) => {
    if (!file) return;
    try {
      setUploadingTaskId(taskId);
      const token = await getAccessToken();
      const uploaded = await uploadFileToDrive(file, token);
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, submissionLink: uploaded.webViewLink, driveFileId: uploaded.id } : t));
    } catch (e) {
      alert('Upload failed. Please try again.');
    } finally {
      setUploadingTaskId(null);
    }
  };

  const resetNewTask = () => {
    setNewTask({
      title: '',
      description: '',
      date: '',
      status: 'incomplete',
      estimatedDuration: 1,
      submissionLink: ''
    });
  };

  const handleAddTask = () => {
    if (!newTask.title.trim() || !newTask.date) return;
    const nextId = (Math.max(0, ...tasks.map(t => parseInt(t.id, 10) || 0)) + 1).toString();
    const taskToAdd: Task = {
      id: nextId,
      title: newTask.title.trim(),
      description: newTask.description.trim(),
      date: newTask.date,
      status: newTask.status,
      estimatedDuration: Number.isFinite(newTask.estimatedDuration) ? newTask.estimatedDuration : 1,
      submissionLink: newTask.submissionLink?.trim() || undefined
    };
    setTasks(prev => [taskToAdd, ...prev]);
    setShowAddForm(false);
    resetNewTask();
  };


  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      {/* Header with Profile */}
      <div className="mb-6 flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Learning Path</h1>
          <p className="text-gray-600 mt-1 text-sm lg:text-base">Track your learning journey and task completion</p>
        </div>
        
        {/* Profile: icon and name only, no container */}
        <div className="flex flex-col items-start">
          <button
            type="button"
            className="flex items-center space-x-3"
            onClick={() => setShowProfileDetails(v => !v)}
            aria-expanded={showProfileDetails}
            aria-label="Toggle profile details"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900">{profile.fullName}</h3>
          </button>

          {showProfileDetails && (
            <div className="mt-2 text-sm text-gray-700 space-y-1">
              <div>Email: <span className="text-gray-900">{profile.email}</span></div>
              <div>Phone: <span className="text-gray-900">{profile.phone}</span></div>
              <div>Course: <span className="text-gray-900">{profile.course === 'beginner' ? 'Beginner' : 'Advanced'}</span></div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/profile/edit')}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-4 lg:px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-base lg:text-lg font-semibold text-gray-900">Task Progress Table</h2>
              <p className="text-xs lg:text-sm text-gray-600">Complete overview of all curriculum tasks with progress tracking</p>
            </div>
            
            {/* Actions */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-2 lg:px-3 py-2 text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Tasks</option>
                  <option value="incomplete">Incomplete</option>
                  <option value="under-evaluation">Under Evaluation</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <button
                onClick={() => setShowAddForm(v => !v)}
                className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-3 lg:px-4 py-2 text-xs lg:text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add Task</span>
              </button>
            </div>
          </div>
        </div>

        {showAddForm && (
          <div className="px-4 lg:px-6 py-4 border-b border-gray-200 bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter task title"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Due Date</label>
                <input
                  type="date"
                  value={newTask.date}
                  onChange={(e) => setNewTask({ ...newTask, date: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter task description"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Estimated Duration (hours)</label>
                <input
                  type="number"
                  min={1}
                  value={newTask.estimatedDuration}
                  onChange={(e) => setNewTask({ ...newTask, estimatedDuration: Math.max(1, parseInt(e.target.value || '1', 10)) })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={newTask.status}
                  onChange={(e) => setNewTask({ ...newTask, status: e.target.value as Task['status'] })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="incomplete">Incomplete</option>
                  <option value="under-evaluation">Under Evaluation</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">Submission Link (optional)</label>
                <input
                  type="url"
                  value={newTask.submissionLink}
                  onChange={(e) => setNewTask({ ...newTask, submissionLink: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://..."
                />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-end space-x-2">
              <button
                onClick={() => { setShowAddForm(false); resetNewTask(); }}
                className="px-3 lg:px-4 py-2 text-xs lg:text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTask}
                className="px-3 lg:px-4 py-2 text-xs lg:text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Save Task
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto overflow-y-auto max-h-[70vh]">
          <table className="w-full table-auto">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-3 lg:px-6 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Task ID
                </th>
                <th className="px-2 lg:px-4 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-1/5">
                  Task Name
                </th>
                <th className="px-2 lg:px-4 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-1/5">
                  Resources
                </th>
                <th className="px-2 lg:px-4 py-3 lg:py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-3 lg:px-6 py-3 lg:py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-3 lg:px-6 py-3 lg:py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-3 lg:px-6 py-3 lg:py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Complete Time
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Estimated Duration
                </th>
                <th className="px-3 lg:px-6 py-3 lg:py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Submission
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {groupedByWeek.map(group => (
                <React.Fragment key={group.key}>
                  <tr>
                    <td colSpan={9} className="bg-gray-100 text-gray-900 font-semibold px-4 lg:px-6 py-2 border-t border-gray-200">
                      {group.label}
                    </td>
                  </tr>
                  {group.tasks.map((task) => (
                    <tr key={task.id} className="hover:bg-gray-50 transition-colors border-b border-gray-100">
                      <td className="px-3 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                        #{task.id}
                      </td>
                      <td className="px-2 lg:px-4 py-3 lg:py-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(task.status)}
                          <span className="text-xs lg:text-sm font-medium text-gray-900 leading-tight">{task.title}</span>
                        </div>
                      </td>
                      <td className="px-2 lg:px-4 py-3 lg:py-4">
                        {resourcesByTaskId[task.id] && resourcesByTaskId[task.id].length > 0 ? (
                          <div className="flex flex-col space-y-1">
                            {resourcesByTaskId[task.id].map((url, idx) => (
                              <a
                                key={idx}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs lg:text-sm text-blue-600 hover:underline break-all"
                              >
                                Resource {idx + 1}
                              </a>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs lg:text-sm text-gray-500">No Resource</span>
                        )}
                      </td>
                      <td className="px-2 lg:px-4 py-3 lg:py-4">
                        <div className="text-xs lg:text-sm text-gray-600 max-w-xs lg:max-w-md">
                          {task.description}
                        </div>
                      </td>
                      <td className="px-3 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-center">
                        <div className="text-xs lg:text-sm text-gray-900">{formatDate(task.date)}</div>
                      </td>
                      <td className="px-3 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-center">
                        <select
                          value={task.status}
                          onChange={(e) => handleStatusChange(task.id, e.target.value as Task['status'])}
                          className="border border-gray-300 rounded-full px-3 py-1 text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="incomplete">Incomplete</option>
                          <option value="under-evaluation">Under Evaluation</option>
                          <option value="completed">Completed</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                        {task.completedTime ? formatTime(task.completedTime) : '-'}
                      </td>
                      <td className="px-3 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-center">
                        <span className="text-xs lg:text-sm text-gray-900">{task.estimatedDuration}h</span>
                      </td>
                      <td className="px-3 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-center">
                        {task.submissionLink ? (
                          <a
                            href={task.submissionLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-2 lg:px-3 py-1 rounded-md text-xs lg:text-sm font-medium text-green-600 bg-green-50 hover:bg-green-100 transition-colors"
                          >
                            <ExternalLink className="w-4 h-4 mr-1" />
                            View Submission
                          </a>
                        ) : (
                          <label className="inline-flex items-center px-2 lg:px-3 py-1 rounded-md text-xs lg:text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer">
                            <input
                              type="file"
                              className="hidden"
                              onChange={(e) => handleFileUpload(task.id, e.target.files?.[0])}
                            />
                            {uploadingTaskId === task.id ? 'Uploading…' : (
                              <div className="inline-flex items-center">
                                <ExternalLink className="w-4 h-4 mr-1" />
                                Upload File
                              </div>
                            )}
                          </label>
                        )}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-8 lg:py-12">
            <XCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-sm lg:text-base text-gray-500">No tasks found for the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;