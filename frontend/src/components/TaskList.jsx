import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete }) => {
  if (tasks.length === 0) {
    return <div style={styles.empty}>No tasks available. Add some tasks to get started!</div>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
};

const styles = {
  empty: {
    textAlign: 'center',
    padding: '40px',
    color: '#6B7280',
    fontSize: '1rem',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
};

export default TaskList;