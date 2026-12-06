import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, projectTitle }) => {
  if (!isOpen) return null; // Conditional Rendering

  return ReactDOM.createPortal(
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex',
      justifyContent: 'center', alignItems: 'center', zIndex: 1000
    }}>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', maxWidth: '400px' }}>
        <h2>{projectTitle}</h2>
        <p>Built during my 2nd Year at Asia Pacific College. Ready for live demo!</p>
        <button onClick={onClose} style={{ marginTop: '1rem' }}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
};

export default Modal;
