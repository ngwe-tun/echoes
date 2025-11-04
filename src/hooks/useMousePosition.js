// src/hooks/useMousePosition.js

import { useState, useEffect } from 'react';

/**
 * This is a custom hook that tracks the mouse's position
 * and returns it as a "normalized" value from -1 to +1.
 */
export const useMousePosition = () => {
  // 1. We store the mouse position in a state
  const [position, setPosition] = useState({ x: 0, y: 0 });

  // 2. We use an effect to add an event listener
  useEffect(() => {

    // 3. This function runs every time the mouse moves
    const handleMouseMove = (e) => {
      // 'window.innerWidth / 2' is the center of the screen.
      // (e.clientX - (window.innerWidth / 2)) gives us a value like -500px to +500px.
      // We divide by the center point to "normalize" it to a simple -1 to +1 range.
      const normX = (e.clientX - (window.innerWidth / 2)) / (window.innerWidth / 2);
      const normY = (e.clientY - (window.innerHeight / 2)) / (window.innerHeight / 2);

      setPosition({ x: normX, y: normY });
    };

    // 4. Add the listener when the component mounts
    window.addEventListener('mousemove', handleMouseMove);

    // 5. Clean up the listener when the component unmounts
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []); // The empty array [] means this effect runs only once

  // 6. Return the normalized position to whatever component uses this hook
  return position;
};