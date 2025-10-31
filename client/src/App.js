import React, { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [editingTask, setEditingTask] = useState(null);

  const API_URL = 'http://localhost:5001/api/tasks';

  // GET - Fetch all tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  // POST - Create new task
  const createTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask)
      });
      const task = await response.json();
      setTasks([task, ...tasks]);
      setNewTask({ title: '', description: '' });
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  // PUT - Update entire task
  const updateTask = async (id, updatedTask) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTask)
      });
      const task = await response.json();
      setTasks(tasks.map(t => t._id === id ? task : t));
      setEditingTask(null);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  // PATCH - Toggle completion status
  const toggleComplete = async (id, completed) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !completed })
      });
      const task = await response.json();
      setTasks(tasks.map(t => t._id === id ? task : t));
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  // DELETE - Delete task
  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(t => t._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ minHeight: '100vh', padding: '2rem 0' }}>
      <div className="container">
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem', color: '#1f2937' }}>
          Simple Task App
        </h1>
        
        {/* Create Task Form */}
        <form onSubmit={createTask} className="card">
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Add New Task</h2>
          <input
            type="text"
            placeholder="Task title"
            value={newTask.title}
            onChange={(e) => setNewTask({...newTask, title: e.target.value})}
            className="form-input"
          />
          <textarea
            placeholder="Task description (optional)"
            value={newTask.description}
            onChange={(e) => setNewTask({...newTask, description: e.target.value})}
            className="form-input"
            rows="3"
          />
          <button type="submit" className="btn btn-primary">
            Add Task (POST)
          </button>
        </form>

        {/* Tasks List */}
        <div>
          {tasks.map(task => (
            <div key={task._id} className="card">
              {editingTask === task._id ? (
                <EditForm 
                  task={task} 
                  onSave={(updatedTask) => updateTask(task._id, updatedTask)}
                  onCancel={() => setEditingTask(null)}
                />
              ) : (
                <TaskItem 
                  task={task}
                  onToggle={() => toggleComplete(task._id, task.completed)}
                  onEdit={() => setEditingTask(task._id)}
                  onDelete={() => deleteTask(task._id)}
                />
              )}
            </div>
          ))}
        </div>

        {tasks.length === 0 && (
          <div style={{ textAlign: 'center', color: '#6b7280', marginTop: '2rem' }}>
            No tasks yet. Create your first task above!
          </div>
        )}
      </div>
    </div>
  );
}

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div style={{ flex: 1 }}>
        <h3 className={task.completed ? 'task-completed' : ''} style={{ fontSize: '1.125rem', fontWeight: '500', margin: '0 0 0.5rem 0' }}>
          {task.title}
        </h3>
        {task.description && (
          <p style={{ fontSize: '0.875rem', margin: '0 0 0.5rem 0', color: task.completed ? '#9ca3af' : '#4b5563' }}>
            {task.description}
          </p>
        )}
        <p style={{ fontSize: '0.75rem', color: '#9ca3af', margin: 0 }}>
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </p>
      </div>
      <div className="task-actions">
        <button
          onClick={onToggle}
          className={`btn ${task.completed ? 'btn-warning' : 'btn-success'}`}
        >
          {task.completed ? 'Undo (PATCH)' : 'Complete (PATCH)'}
        </button>
        <button onClick={onEdit} className="btn btn-primary">
          Edit (PUT)
        </button>
        <button onClick={onDelete} className="btn btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
}

function EditForm({ task, onSave, onCancel }) {
  const [editedTask, setEditedTask] = useState({
    title: task.title,
    description: task.description || '',
    completed: task.completed
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(editedTask);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={editedTask.title}
        onChange={(e) => setEditedTask({...editedTask, title: e.target.value})}
        className="form-input"
      />
      <textarea
        value={editedTask.description}
        onChange={(e) => setEditedTask({...editedTask, description: e.target.value})}
        className="form-input"
        rows="2"
      />
      <div className="task-actions">
        <button type="submit" className="btn btn-success">
          Save (PUT)
        </button>
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default App;