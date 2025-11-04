import React from 'react';

function TypingIndicator() {
  return (
    <div className="d-flex justify-content-start my-2">
      <div className="bg-light p-3 rounded shadow-sm">
        <div className="typing-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;