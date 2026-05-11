import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Calendar, AlertCircle } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import { priorityLevels } from '../data/initialData';

function TaskCard({ task, onClick }) {
  const { teamMembers } = useTask();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const priority = priorityLevels.find(p => p.id === task.priority);
  const assignedMembers = teamMembers.filter(m => task.assignees?.includes(m.id));
  
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date();

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="task-card"
      onClick={onClick}
    >
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div className="task-title">{task.title}</div>
        </div>
        {priority && (
          <span className={`priority-badge priority-${priority.id}`}>
            {priority.label}
          </span>
        )}
      </div>

      {task.description && (
        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          {task.description}
        </p>
      )}

      {task.tags && task.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', marginBottom: '0.75rem' }}>
          {task.tags.map((tag, i) => (
            <span
              key={i}
              style={{
                padding: '0.25rem 0.5rem',
                background: 'var(--bg-secondary)',
                borderRadius: '0.25rem',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {assignedMembers.length > 0 && (
          <div style={{ display: 'flex', marginLeft: '-0.5rem' }}>
            {assignedMembers.map((member, i) => (
              <div
                key={member.id}
                style={{
                  width: '2rem',
                  height: '2rem',
                  borderRadius: '50%',
                  background: member.color,
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  border: '2px solid var(--bg-card)',
                  marginLeft: i > 0 ? '-0.5rem' : '0',
                }}
                title={member.name}
              >
                {member.avatar}
              </div>
            ))}
          </div>
        )}

        {task.dueDate && (
          <div
            style={{
              fontSize: '0.75rem',
              color: isOverdue ? 'var(--error)' : 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.375rem',
            }}
          >
            {isOverdue ? <AlertCircle size={14} /> : <Calendar size={14} />}
            {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
