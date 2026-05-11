import { createContext, useContext, useState, useEffect } from 'react';
import { initialBoards, initialColumns, initialTasks, teamMembers } from '../data/initialData';

const TaskContext = createContext();

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTask must be used within TaskProvider');
  return context;
};

export const TaskProvider = ({ children }) => {
  const [boards, setBoards] = useState(() => {
    const saved = localStorage.getItem('taskflow_boards');
    return saved ? JSON.parse(saved) : initialBoards;
  });

  const [columns, setColumns] = useState(() => {
    const saved = localStorage.getItem('taskflow_columns');
    return saved ? JSON.parse(saved) : initialColumns;
  });

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskflow_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [activeBoard, setActiveBoard] = useState(() => {
    const saved = localStorage.getItem('taskflow_activeBoard');
    return saved || 'board-1';
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('taskflow_theme');
    return saved || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('taskflow_boards', JSON.stringify(boards));
  }, [boards]);

  useEffect(() => {
    localStorage.setItem('taskflow_columns', JSON.stringify(columns));
  }, [columns]);

  useEffect(() => {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('taskflow_activeBoard', activeBoard);
  }, [activeBoard]);

  useEffect(() => {
    localStorage.setItem('taskflow_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const addTask = (columnId, task) => {
    const newTask = {
      ...task,
      id: `task-${Date.now()}`,
      columnId,
      boardId: activeBoard,
    };
    setTasks(prev => ({
      ...prev,
      [activeBoard]: [...(prev[activeBoard] || []), newTask],
    }));
  };

  const updateTask = (taskId, updates) => {
    setTasks(prev => ({
      ...prev,
      [activeBoard]: prev[activeBoard].map(task =>
        task.id === taskId ? { ...task, ...updates } : task
      ),
    }));
  };

  const deleteTask = (taskId) => {
    setTasks(prev => ({
      ...prev,
      [activeBoard]: prev[activeBoard].filter(task => task.id !== taskId),
    }));
  };

  const moveTask = (taskId, newColumnId) => {
    setTasks(prev => ({
      ...prev,
      [activeBoard]: prev[activeBoard].map(task =>
        task.id === taskId ? { ...task, columnId: newColumnId } : task
      ),
    }));
  };

  const addColumn = (title) => {
    const newColumn = {
      id: `col-${Date.now()}`,
      title,
      boardId: activeBoard,
    };
    setColumns(prev => ({
      ...prev,
      [activeBoard]: [...(prev[activeBoard] || []), newColumn],
    }));
  };

  const updateColumn = (columnId, updates) => {
    setColumns(prev => ({
      ...prev,
      [activeBoard]: prev[activeBoard].map(col =>
        col.id === columnId ? { ...col, ...updates } : col
      ),
    }));
  };

  const deleteColumn = (columnId) => {
    setColumns(prev => ({
      ...prev,
      [activeBoard]: prev[activeBoard].filter(col => col.id !== columnId),
    }));
    setTasks(prev => ({
      ...prev,
      [activeBoard]: prev[activeBoard].filter(task => task.columnId !== columnId),
    }));
  };

  const addBoard = (board) => {
    const newBoard = {
      ...board,
      id: `board-${Date.now()}`,
    };
    setBoards(prev => [...prev, newBoard]);
    setColumns(prev => ({ ...prev, [newBoard.id]: [] }));
    setTasks(prev => ({ ...prev, [newBoard.id]: [] }));
  };

  const updateBoard = (boardId, updates) => {
    setBoards(prev => prev.map(board =>
      board.id === boardId ? { ...board, ...updates } : board
    ));
  };

  const deleteBoard = (boardId) => {
    setBoards(prev => prev.filter(board => board.id !== boardId));
    const newColumns = { ...columns };
    delete newColumns[boardId];
    setColumns(newColumns);
    const newTasks = { ...tasks };
    delete newTasks[boardId];
    setTasks(newTasks);
    if (activeBoard === boardId && boards.length > 1) {
      setActiveBoard(boards.find(b => b.id !== boardId).id);
    }
  };

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const value = {
    boards,
    columns: columns[activeBoard] || [],
    tasks: tasks[activeBoard] || [],
    activeBoard,
    theme,
    teamMembers,
    setActiveBoard,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    addColumn,
    updateColumn,
    deleteColumn,
    addBoard,
    updateBoard,
    deleteBoard,
    toggleTheme,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
