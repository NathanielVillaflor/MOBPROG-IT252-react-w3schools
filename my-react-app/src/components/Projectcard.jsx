import React from 'react';

const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => {
  // CSS-in-JS Object
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1.2rem',
    backgroundColor: isCompleted ? '#ffffff' : '#fff8e7', // Ternary Operator
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  };

  // JSX If Statement (handled via variable before return)
  let statusBadge;
  if (isCompleted) {
    statusBadge = <span style={{ color: 'green', fontWeight: 'bold' }}>✓ Completed</span>;
  } else {
    statusBadge = <span style={{ color: 'orange', fontWeight: 'bold' }}>⏳ Ongoing APC Project</span>;
  }

  return (
    <div style={cardStyle}>
      <h3>{title}</h3> {/* JSX Expression */}
      <p><small>Subject: {course}</small></p>
      <p>Tech: {techStack.join(', ')}</p>
      <div style={{ margin: '10px 0' }}>{statusBadge}</div>
      
      {/* React Events */}
      <button onClick={() => onSelect(title)}>View Details</button>
    </div>
  );
};

export default ProjectCard;
