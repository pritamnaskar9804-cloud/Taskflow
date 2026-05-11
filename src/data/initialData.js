export const teamMembers = [
  { id: 1, name: 'Alex Chen', avatar: 'AC', color: '#6366f1' },
  { id: 2, name: 'Sarah Miller', avatar: 'SM', color: '#ec4899' },
  { id: 3, name: 'Mike Johnson', avatar: 'MJ', color: '#8b5cf6' },
  { id: 4, name: 'Emma Davis', avatar: 'ED', color: '#10b981' },
  { id: 5, name: 'You', avatar: 'YO', color: '#f59e0b' },
];

export const priorityLevels = [
  { id: 'low', label: 'Low', color: '#10b981' },
  { id: 'medium', label: 'Medium', color: '#f59e0b' },
  { id: 'high', label: 'High', color: '#ef4444' },
  { id: 'urgent', label: 'Urgent', color: '#dc2626' },
];

export const initialBoards = [
  {
    id: 'board-1',
    name: 'Website Redesign',
    description: 'Complete overhaul of company website',
    color: '#6366f1',
    icon: '🎨',
  },
  {
    id: 'board-2',
    name: 'Mobile App Development',
    description: 'iOS and Android app development',
    color: '#ec4899',
    icon: '📱',
  },
];

export const initialColumns = {
  'board-1': [
    { id: 'col-1', title: 'To Do', boardId: 'board-1' },
    { id: 'col-2', title: 'In Progress', boardId: 'board-1' },
    { id: 'col-3', title: 'Review', boardId: 'board-1' },
    { id: 'col-4', title: 'Done', boardId: 'board-1' },
  ],
  'board-2': [
    { id: 'col-5', title: 'Backlog', boardId: 'board-2' },
    { id: 'col-6', title: 'In Development', boardId: 'board-2' },
    { id: 'col-7', title: 'Testing', boardId: 'board-2' },
    { id: 'col-8', title: 'Deployed', boardId: 'board-2' },
  ],
};

export const initialTasks = {
  'board-1': [
    {
      id: 'task-1',
      title: 'Create wireframes for homepage',
      description: 'Design low-fidelity wireframes for the new homepage layout',
      columnId: 'col-1',
      boardId: 'board-1',
      priority: 'high',
      assignees: [1, 5],
      dueDate: '2026-05-15',
      tags: ['design', 'ux'],
      subtasks: [
        { id: 'sub-1', text: 'Research competitor sites', completed: true },
        { id: 'sub-2', text: 'Sketch initial concepts', completed: false },
      ],
    },
    {
      id: 'task-2',
      title: 'Set up development environment',
      description: 'Configure Next.js project with TypeScript',
      columnId: 'col-2',
      boardId: 'board-1',
      priority: 'medium',
      assignees: [3],
      dueDate: '2026-05-10',
      tags: ['development'],
      subtasks: [],
    },
    {
      id: 'task-3',
      title: 'Design system documentation',
      description: 'Document colors and typography',
      columnId: 'col-3',
      boardId: 'board-1',
      priority: 'low',
      assignees: [1, 2],
      dueDate: '2026-05-20',
      tags: ['design'],
      subtasks: [],
    },
    {
      id: 'task-4',
      title: 'Launch hero section',
      description: 'Deploy hero to production',
      columnId: 'col-4',
      boardId: 'board-1',
      priority: 'urgent',
      assignees: [3, 5],
      dueDate: '2026-05-08',
      tags: ['deployment'],
      subtasks: [],
    },
  ],
  'board-2': [
    {
      id: 'task-5',
      title: 'User authentication flow',
      description: 'Implement login and signup',
      columnId: 'col-5',
      boardId: 'board-2',
      priority: 'high',
      assignees: [3, 4],
      dueDate: '2026-05-18',
      tags: ['backend', 'security'],
      subtasks: [],
    },
    {
      id: 'task-6',
      title: 'API integration',
      description: 'Connect frontend to REST API',
      columnId: 'col-6',
      boardId: 'board-2',
      priority: 'high',
      assignees: [3],
      dueDate: '2026-05-16',
      tags: ['development'],
      subtasks: [],
    },
  ],
};
