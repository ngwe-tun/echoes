// Inside src/components/MessageBubble.jsx

import React, { useState, useEffect } from 'react'; // <-- Import useState and useEffect

function MessageBubble({ text, sender, type }) {
  const isPlayer = sender === 'player';
  const isEcho = type === 'echo';

  // New state to control the glitching animation
  const [isGlitching, setIsGlitching] = useState(isEcho); // Start glitching if it's an echo

  // This effect runs only when isEcho changes (i.e., when the component is first rendered as an echo)
  useEffect(() => {
    let timer;
    if (isEcho) {
      // If it's an echo, set a timeout to stop glitching after 3 seconds
      timer = setTimeout(() => {
        setIsGlitching(false); // Stop glitching
      }, 3000); // <-- Adjust glitch duration here (3000ms = 3 seconds)
    }

    // Cleanup function: Clear the timeout if the component unmounts
    return () => {
      clearTimeout(timer);
    };
  }, [isEcho]); // Only re-run if isEcho changes (effectively once per echo message)


  const alignment = isPlayer ? 'justify-content-end' : 'justify-content-start';
  
  // Conditionally apply the 'echo-message' class only if it's an echo AND still glitching
  const bubbleClass = isPlayer 
    ? 'bg-primary text-white' 
    : isEcho && isGlitching // <-- Only apply echo-message if isEcho and isGlitching are true
      ? 'echo-message' 
      : 'bg-light text-dark shadow-sm'; 

  return (
    <div className={`d-flex ${alignment} my-2`}>
      <div
        className={`p-3 rounded ${bubbleClass}`}
        style={{ maxWidth: '75%' }}
      >
        {text}
      </div>
    </div>
  );
}

export default MessageBubble;