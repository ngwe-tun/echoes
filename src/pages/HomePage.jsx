import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './HomePage.css';
import { useMousePosition } from '../hooks/useMousePosition';

// --- Our list of "echoes" to flicker ---
const echoes = [
  "Let me go.",
  "It's all your fault.",
  "Why did you...",
  "Don't forget me.",
  "I'm still here."
];

// --- The normal tagline ---
const normalTagline = "You have 1 unread message.";

function HomePage() {
  const navigate = useNavigate();

  // --- States for the Tagline Flicker ---
  // (We are keeping this, it will be the notification content)
  const [tagline, setTagline] = useState(normalTagline);
  const [isGlitching, setIsGlitching] = useState(false);

  // --- States for Audio ---
  const audioRef = useRef(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  // --- State for Audio Prompt ---
  const [showPrompt, setShowPrompt] = useState(false);

  // --- State for Page Fade-Out ---
  const [isFadingOut, setIsFadingOut] = useState(false);

  // --- Effect for Tagline Flicker (No changes needed) ---
  useEffect(() => {
    let flickerTimeout;
    const scheduleFlicker = () => {
      const randomInterval = Math.random() * 4000 + 3000;
      flickerTimeout = setTimeout(() => {
        const randomEcho = echoes[Math.floor(Math.random() * echoes.length)];
        // Create a new audio object for the glitch sound
        const glitchSound = new Audio('/glitch-static.mp3');
        // Set its volume (glitches are often best when a bit quieter)
        glitchSound.volume = 0.02;
        // Play the sound
        glitchSound.play();
        setIsGlitching(true);
        setTagline(randomEcho);
        setTimeout(() => {
          setIsGlitching(false);
          setTagline(normalTagline);
          scheduleFlicker();
        }, 500);
      }, randomInterval);
    };
    scheduleFlicker();
    return () => {
      clearTimeout(flickerTimeout);
    };
  }, []); // Runs once

  // --- NEW Effect for the Audio Prompt ---
  // Since the title typing is gone, we'll just show the prompt after a short delay
  useEffect(() => {
    const promptTimer = setTimeout(() => {
      setShowPrompt(true);
    }, 2000); // Show prompt after 2 seconds
    
    return () => clearTimeout(promptTimer);
  }, []);

  // --- Function to handle the first click (for audio) ---
  const handlePageClick = () => {
    if (!hasInteracted) {
      audioRef.current.play().catch(error => {
        console.error("Audio playback failed:", error);
      });
      setHasInteracted(true);
    }
  };

  // --- Function for cinematic navigation with AUDIO FADE ---
  const handleNavigate = (e) => {
    // 1. Prevent the link from navigating immediately
    e.preventDefault();

    // Create a new audio object for the tap sound
    const tapSound = new Audio('/ui-tap.mp3');
    // Set its volume (0.7 = 70%. Adjust this to your liking)
    tapSound.volume = 0.7;
    // Play the sound
    tapSound.play();

    // 2. Start the visual fade-out
    setIsFadingOut(true);

    // --- 3. NEW: Audio Fade-Out Logic ---
    const audio = audioRef.current; // Get the <audio> element
    if (audio) {
      const fadeDuration = 3000;   // Total fade time (ms), MUST match CSS
      const fadeInterval = 50;    // How often to update (ms)
      const totalSteps = fadeDuration / fadeInterval;
      
      // Calculate how much to lower the volume each "step"
      const volumeStep = audio.volume / totalSteps;

      // Start an interval timer that runs every 50ms
      const fadeTimer = setInterval(() => {
        // Lower the volume
        audio.volume -= volumeStep;

        // If volume is at or below 0, stop the timer and pause the audio
        if (audio.volume <= 0.01) {
          audio.volume = 0;
          audio.pause(); // Stop the audio
          clearInterval(fadeTimer); // Stop the interval
        }
      }, fadeInterval);
    }
    // --- End of Audio Logic ---

    // 4. Set the page navigation (same as before)
    // This runs *at the same time* as the audio fade
    setTimeout(() => {
      navigate('/game');
    }, 3000); // This MUST match your animation duration
  };

  // --- This is the HTML that gets rendered ---
  return (
    <div className="homepage-container" onClick={handlePageClick}>
      
      <audio ref={audioRef} src="/ambient-void.mp3" loop />
      
      {/* This is the "phone" shape */}
      <div className="notification-box">
        
        {/* --- Part 1: The Status Bar --- */}
        <div className="status-bar">
          <span className="status-bar-time">3:33 AM</span>
          <span className="status-bar-icons">
            {/* SVG for Wi-Fi/Signal (low) */}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
            {/* SVG for Low Battery */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"><path d="M4 7h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"></path><line x1="18" y1="13" x2="18" y2="11"></line><line x1="6" y1="11" x2="6" y2="13"></line></svg>
          </span>
        </div>
        
        {/* --- Part 2: The Notification --- */}
        {/* We use a Link so the *entire* widget is clickable */}
        <Link to="/game" className="notification-widget" onClick={handleNavigate}>
          <div className="notification-header">
            {/* SVG for Messages Icon */}
            <svg className="notification-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            <strong className="notification-app-name">Messages</strong>
            <span className="notification-time">· now</span>
          </div>
          <div className="notification-content">
            <span className="notification-sender">UNKNOWN SENDER</span>
            
            {/* This is where our flickering tagline now lives! */}
            <span className={isGlitching ? 'tagline tagline-glitch' : 'tagline'}>
              {tagline}
            </span>
          </div>
        </Link>
        
        {/* --- Part 3: The Prompts --- */}
        <div className="prompt-area">
          {showPrompt && !hasInteracted && (
            <p className="audio-prompt">
              [ Click here to experience the audio ]
            </p>
          )}
        </div>
        
      </div>

      <div className="developer-credit">
        Developed by Ngwe Tun
      </div>
      
      {/* --- Page Fader (no change) --- */}
      {isFadingOut && <div className="page-fader"></div>}

    </div>
  );
}

export default HomePage;