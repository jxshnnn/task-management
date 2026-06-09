import { useState, useEffect, useCallback } from 'react';
import { Plus, ClipboardList, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuth from '../hooks/useAuth.js';
import * as taskService from '../services/taskService.js';
import TaskCard from '../components/TaskCard.jsx';
import TaskForm from '../components/TaskForm.jsx';
import SearchBar from '../components/SearchBar.jsx';
import FilterDropdown from '../components/FilterDropdown.jsx';
import Pagination from '../components/Pagination.jsx';
import { TASK_STATUS, ITEMS_PER_PAGE } from '../utils/constants.js';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="card p-5 flex items-center gap-4">
      <div className={`flex items-center justify-center w-11 h-11 rounded-xl ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      </div>
    </div>
  );
}

function Dashboard() {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [stats, setStats] = useState({ total: 0, pending: 0, completed: 0 });

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState(TASK_STATUS.ALL);

  const [fetchLoading, setFetchLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [toggleLoading, setToggleLoading] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const loadTasks = useCallback(async () => {
    setFetchLoading(true);
    try {
      const res = await taskService.fetchTasks({
        status: filter,
        search,
        page,
        limit: ITEMS_PER_PAGE,
      });
      setTasks(res.data.tasks);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch {
      toast.error('Failed to load tasks');
    } finally {
      setFetchLoading(false);
    }
  }, [filter, search, page]);

  const loadStats = useCallback(async () => {
    try {
      const [all, pending, completed] = await Promise.all([
        taskService.fetchTasks({ limit: 1 }),
        taskService.fetchTasks({ status: 'pending', limit: 1 }),
        taskService.fetchTasks({ status: 'completed', limit: 1 }),
      ]);
      setStats({
        total: all.data.total,
        pending: pending.data.total,
        completed: completed.data.total,
      });
    } catch {
      // stats failure is non-critical
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  useEffect(() => {
    loadStats();
  }, [loadStats, tasks]);

  // Reset to page 1 when filter or search changes
  useEffect(() => {
    setPage(1);
  }, [filter, search]);

  const handleCreateTask = async (data) => {
    setFormLoading(true);
    try {
      await taskService.createTask(data);
      toast.success('Task created!');
      setShowForm(false);
      loadTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create task');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateTask = async (data) => {
    setFormLoading(true);
    try {
      await taskService.updateTask(editingTask._id, data);
      toast.success('Task updated!');
      setEditingTask(null);
      loadTasks();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await taskService.deleteTask(id);
      toast.success('Task deleted');
      loadTasks();
    } catch {
      toast.error('Failed to delete task');
    }
  };

  const handleToggleStatus = async (id) => {
    setToggleLoading(id);
    try {
      await taskService.toggleTaskStatus(id);
      toast.success('Status updated');
      loadTasks();
    } catch {
      toast.error('Failed to update status');
    } finally {
      setToggleLoading(null);
    }
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setShowForm(false);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Welcome back, {user?.name}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
          Here is a summary of your tasks today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          icon={ClipboardList}
          label="Total Tasks"
          value={stats.total}
          color="bg-primary-600"
        />
        <StatCard
          icon={Clock}
          label="Pending"
          value={stats.pending}
          color="bg-amber-500"
        />
        <StatCard
          icon={CheckCircle2}
          label="Completed"
          value={stats.completed}
          color="bg-green-500"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <FilterDropdown value={filter} onChange={setFilter} />
        <button
          id="add-task-button"
          onClick={() => { setShowForm(true); setEditingTask(null); }}
          className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Plus size={16} />
          Add Task
        </button>
      </div>

      {fetchLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={32} className="animate-spin text-primary-600" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="text-center py-20">
          <ClipboardList size={48} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <p className="text-gray-500 dark:text-gray-400 font-medium">No tasks found</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            {search || filter !== TASK_STATUS.ALL
              ? 'Try adjusting your search or filter'
              : 'Click "Add Task" to create your first task'}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEditForm}
                onDelete={handleDeleteTask}
                onToggleStatus={handleToggleStatus}
                toggleLoading={toggleLoading}
              />
            ))}
          </div>
          <Pagination page={page} pages={pages} onPageChange={setPage} />
        </>
      )}

      {(showForm || editingTask) && (
        <TaskForm
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onClose={closeForm}
          defaultValues={editingTask || {}}
          loading={formLoading}
        />
      )}
    </div>
  );
}

export default Dashboard;
