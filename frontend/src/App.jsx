import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const API_URL = 'http://localhost:5000/api/tasks';

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      if (data.success) {
        setTasks(data.data);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleToggle = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'PATCH' });
      fetchTasks();
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.logo}>TaskFlow</h1>
        <p style={styles.subtitle}>Supercharge your personal productivity flow.</p>
      </header>
      <main style={styles.main}>
        <div style={styles.leftCol}>
          <TaskForm onTaskAdded={fetchTasks} />
        </div>
        <div style={styles.rightCol}>
          <h2 style={styles.sectionTitle}>Task Board</h2>
          <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#F3F4F6',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    paddingBottom: '40px',
  },
  header: {
    backgroundColor: '#4F46E5',
    color: '#ffffff',
    padding: '30px 20px',
    textAlign: 'center',
    marginBottom: '30px',
  },
  logo: { margin: 0, fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.05em' },
  subtitle: { margin: '5px 0 0 0', opacity: '0.9', fontSize: '1.1rem' },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gap: '30px',
  },
  leftCol: { display: 'flex', flexDirection: 'column' },
  rightCol: { display: 'flex', flexDirection: 'column' },
  sectionTitle: { margin: '0 0 16px 0', color: '#374151', fontSize: '1.25rem', fontWeight: '700' },
};

export default App;