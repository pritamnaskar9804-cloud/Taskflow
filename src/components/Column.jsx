import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus, MoreHorizontal } from 'lucide-react';
import TaskCard from './TaskCard';

function Column({ column, tasks, onAddTask, onTaskClick }) {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div className="column">
      <div className="column-header">
        <div className="column-title">
          {column.title}
          <span className="column-count">{tasks.length}</span>
        </div>
        <button className="icon-btn" style={{ padding: '0.25rem' }}>
          <MoreHorizontal size={16} />
        </button>
      </div>

      <div
        ref={setNodeRef}
        className="column-body"
        style={{ minHeight: tasks.length === 0 ? '200px' : 'auto' }}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
          ))}
        </SortableContext>

        <button className="add-task-btn" onClick={() => onAddTask(column.id)}>
          <Plus size={16} /> Add Task
        </button>
      </div>
    </div>
  );
}

export default Column;
