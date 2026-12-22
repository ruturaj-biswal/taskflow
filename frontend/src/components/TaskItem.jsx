import React from 'react';

const TaskItem = ({ task, onToggle, onDelete }) => {
  return (
    <div style={{ ...styles.card, borderLeft: task.completed ? '5px solid #10B981' : '5px solid #F59E0B' }}>
      <div style={styles.content}>
        <h3 style={{ ...styles.title, textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#9CA3AF' : '#1F2937' }}>
          {task.title}
        </h3>
        <p style={{ ...styles.desc, color: task.completed ? '#9CA3AF' : '#4B5563' }}>{task.description}</p>
      </div>
      <div style={styles.actions}>
        <button onClick={() => onToggle(task._id)} style={{ ...styles.btn, backgroundColor: task.completed ? '#E0F2FE' : '#ECFDF5', color: task.completed ? '#0369A1' : '#047857' }}>
          {task.completed ? 'Mark Active' : 'Complete'}
        </button>
        <button onClick={() => onDelete(task._id)} style={{ ...styles.btn, backgroundColor: '#FEE2E2', color: '#B91C1C' }}>
          Delete
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: '16px',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
    marginBottom: '12px',
    transition: 'transform 0.2s',
  },
  content: { display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, paddingRight: '16px' },
  title: { margin: 0, fontSize: '1.1rem', fontWeight: '600' },
  desc: { margin: 0, fontSize: '0.9rem' },
  actions: { display: 'flex', gap: '8px' },
  btn: {
    padding: '8px 14px',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '600',
    fontSize: '0.85rem',
    cursor: 'pointer',
  },
};

export default TaskItem;