import React, { useState, useEffect, useRef } from 'react';

import storyData from "../story.json";
import MessageBubble from "../components/MessageBubble"; 
import ChoiceButton from "../components/ChoiceButton"; 
import TypingIndicator from "../components/TypingIndicator"; 
import './Game.css';

function Game() { // Renamed from App to Game
  // State to hold all messages (player and npc)
  const [messages, setMessages] = useState([]);
  
  // State to hold the current node key (e.g., "start", "whats_up")
  const [currentNodeKey, setCurrentNodeKey] = useState('start');
  
  // State to show the "typing..." indicator
  const [isTyping, setIsTyping] = useState(false);

  // Get the current node's data from the story
  const currentNode = storyData[currentNodeKey];

  // This ref is used to auto-scroll to the bottom of the chat
  const messagesEndRef = useRef(null);

  // Function to scroll to the bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // This effect runs when the app first loads
  useEffect(() => {
    // Add the very first message from the "start" node
    setMessages([
      {
        text: storyData.start.text,
        sender: storyData.start.sender,
        type: storyData.start.type
      },
    ]);
  }, []);

  // This effect runs every time the 'messages' array changes
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // This is the main function that handles a player's choice
  const handleChoice = (choice) => {
    // 1. Add the player's choice as a message
    const playerMessage = {
      text: choice.text,
      sender: 'player',
    };
    setMessages((prevMessages) => [...prevMessages, playerMessage]);

    // 2. Set "typing" indicator to true
    setIsTyping(true);

    // 3. Get the target node
    const targetNode = storyData[choice.target];

    // 4. Simulate NPC typing with a delay
    setTimeout(() => {
      // 5. Add the NPC's response
      const npcMessage = {
        text: targetNode.text,
        sender: targetNode.sender,
        type: targetNode.type
      };
      setMessages((prevMessages) => [...prevMessages, npcMessage]);

      // 6. Stop typing and set the new current node
      setIsTyping(false);
      setCurrentNodeKey(choice.target);
    }, 1500); // 1.5 second delay
  };

  return (
    <div className="chat-window">
      {/* 1. The Message List Area */}
      <div className="message-list">
        {messages.map((msg, index) => (
          <MessageBubble
            key={index}
            text={msg.text}
            sender={msg.sender}
            type={msg.type}  /* <-- ADD THIS LINE */
          />
        ))}
        
        {/* Show typing indicator if NPC is "typing" */}
        {isTyping && <TypingIndicator />}
        
        {/* This empty div is our "anchor" for auto-scrolling */}
        <div ref={messagesEndRef} />
      </div>

      {/* 2. The Choice Button Area */}
      <div className="choice-list">
        {/* Only show choices if the NPC is NOT typing and it's not the end */}
        {!isTyping && !currentNode.end && currentNode.choices.map((choice, index) => (
          <ChoiceButton
            key={index}
            text={choice.text}
            onClick={() => handleChoice(choice)}
          />
        ))}
      </div>
    </div>
  );
}

export default Game;