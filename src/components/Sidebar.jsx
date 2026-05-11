import { Plus } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import { useState } from 'react';

function Sidebar({ onAddBoard }) {
  const { boards, activeBoard, setActiveBoard } = useTask();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="logo">TaskFlow</h1>
      </div>
      
      <nav className="sidebar-nav">
        <div className="sidebar-section">
          <div className="sidebar-section-title">Your Boards</div>
          <div className="board-list">
            {boards.map(board => (
              <div
                key={board.id}
                className={`board-item ${activeBoard === board.id ? 'active' : ''}`}
                onClick={() => setActiveBoard(board.id)}
              >
                <span className="board-icon">{board.icon}</span>
                <div className="board-info">
                  <div className="board-name">{board.name}</div>
                  <div className="board-desc">{board.description}</div>
                </div>
              </div>
            ))}
            
            <button className="add-board-btn" onClick={onAddBoard}>
              <Plus size={16} /> Add New Board
            </button>
          </div>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;
