import { Pencil, Trash2, CheckCircle, Clock } from 'lucide-react';

function TaskCard({ task, onEdit, onDelete, onToggleStatus, toggleLoading }) {
  const isCompleted = task.status === 'completed';

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="card p-5 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200 animate-fade-in">
      <div className="flex items-start justify-between gap-3">
        <h3
          className={`font-semibold text-gray-900 dark:text-gray-100 leading-snug flex-1 ${
            isCompleted ? 'line-through text-gray-400 dark:text-gray-500' : ''
          }`}
        >
          {task.title}
        </h3>
        <span
          className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${
            isCompleted
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
              : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
          }`}
        >
          {isCompleted ? 'Completed' : 'Pending'}
        </span>
      </div>

      {task.description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
          {task.description}
        </p>
      )}

      <p className="text-xs text-gray-400 dark:text-gray-500">
        Created {formatDate(task.createdAt)}
      </p>

      <div className="flex items-center gap-2 pt-1 border-t border-gray-100 dark:border-gray-700">
        <button
          id={`toggle-status-${task._id}`}
          onClick={() => onToggleStatus(task._id)}
          disabled={toggleLoading === task._id}
          className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
            isCompleted
              ? 'text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20'
              : 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20'
          } disabled:opacity-50`}
        >
          {isCompleted ? (
            <Clock size={13} />
          ) : (
            <CheckCircle size={13} />
          )}
          {toggleLoading === task._id
            ? 'Updating...'
            : isCompleted
            ? 'Mark Pending'
            : 'Mark Done'}
        </button>

        <div className="ml-auto flex items-center gap-1">
          <button
            id={`edit-task-${task._id}`}
            onClick={() => onEdit(task)}
            className="p-2 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
            aria-label="Edit task"
          >
            <Pencil size={14} />
          </button>
          <button
            id={`delete-task-${task._id}`}
            onClick={() => onDelete(task._id)}
            className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
            aria-label="Delete task"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
