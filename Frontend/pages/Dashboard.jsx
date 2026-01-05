import axios from 'axios';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem('token');

  // Fetch tasks
  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/api/tasks', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    await axios.post(
      'http://localhost:5000/api/tasks',
      { title: newTitle },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setNewTitle('');
    fetchTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchTasks();
  };

  // Edit task
  const editTask = async (id) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      { title: newTitle },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setEditId(null);
    setNewTitle('');
    fetchTasks();
  };

  return (
    <div>
      <h2>My Tasks</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
      />

      {editId ? (
        <button onClick={() => editTask(editId)}>Update</button>
      ) : (
        <button onClick={addTask}>Add</button>
      )}

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title}

            <button
              onClick={() => {
                setEditId(task._id);
                setNewTitle(task.title);
              }}
            >
              Edit
            </button>

            <button onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
