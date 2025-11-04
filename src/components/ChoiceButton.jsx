import React from 'react';

function ChoiceButton({ text, onClick }) {
  return (
    <button
      className="btn btn-outline-primary d-block w-100 mb-2"
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default ChoiceButton;