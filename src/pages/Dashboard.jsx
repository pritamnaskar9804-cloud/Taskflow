import { useState } from 'react';
import { Search, Bell, Sun, Moon, Plus, User } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import Sidebar from '../components/Sidebar';
import KanbanBoard from '../components/KanbanBoard';
import TaskModal from '../components/TaskModal';
import BoardModal from '../components/BoardModal';
import { showToast } from '../components/Toast';

function Dashboard() {
  const { boards, activeBoard, theme, toggleTheme, addTask, updateTask, addBoard } = useTask();
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showBoardModal, setShowBoardModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedColumnId, setSelectedColumnId] = useState(null);

  const currentBoard = boards.find(b => b.id === activeBoard);

  const handleAddTask = (columnId) => {
    setSelectedColumnId(columnId);
    setSelectedTask(null);
    setShowTaskModal(true);
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setSelectedColumnId(task.columnId);
    setShowTaskModal(true);
  };

  const handleSaveTask = (taskData) => {
    if (selectedTask) {
      updateTask(selectedTask.id, taskData);
      showToast('Task updated successfully!');
    } else {
      addTask(selectedColumnId, taskData);
      showToast('Task created successfully!');
    }
    setShowTaskModal(false);
    setSelectedTask(null);
  };

  const handleAddBoard = () => {
    setShowBoardModal(true);
  };

  const handleSaveBoard = (boardData) => {
    addBoard(boardData);
    showToast('Board created successfully!');
    setShowBoardModal(false);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '1.5rem' }}>{currentBoard?.icon}</span>
          {currentBoard?.name}
        </h2>

        <div style={{ flex: 1, maxWidth: '400px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search tasks..."
            style={{
              width: '100%',
              padding: '0.5rem 0.75rem 0.5rem 2.5rem',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              borderRadius: '0.5rem',
              fontSize: '0.875rem',
              color: 'var(--text-primary)',
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            onClick={() => handleAddTask(null)}
            className="btn btn-primary"
            style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
          >
            <Plus size={16} /> New Task
          </button>

          <button
            onClick={toggleTheme}
            className="icon-btn"
            style={{ padding: '0.5rem' }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="icon-btn" style={{ padding: '0.5rem', position: 'relative' }}>
            <Bell size={20} />
            <span style={{
              position: 'absolute',
              top: '0.25rem',
              right: '0.25rem',
              width: '8px',
              height: '8px',
              background: 'var(--error)',
              borderRadius: '50%',
            }}></span>
          </button>

          <button className="icon-btn" style={{ padding: '0.5rem' }}>
            <User size={20} />
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <Sidebar onAddBoard={handleAddBoard} />
        <KanbanBoard onAddTask={handleAddTask} onTaskClick={handleTaskClick} />
      </div>

      {showTaskModal && (
        <TaskModal
          task={selectedTask}
          columnId={selectedColumnId}
          onClose={() => {
            setShowTaskModal(false);
            setSelectedTask(null);
          }}
          onSave={handleSaveTask}
        />
      )}

      {showBoardModal && (
        <BoardModal
          onClose={() => setShowBoardModal(false)}
          onSave={handleSaveBoard}
        />
      )}
    </div>
  );
}

export default Dashboard;
