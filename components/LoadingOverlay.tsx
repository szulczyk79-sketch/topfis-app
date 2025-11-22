import React, { useState, useEffect } from 'react';

interface LoadingOverlayProps {
  messages: string[];
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ messages }) => {
  const [currentMessage, setCurrentMessage] = useState(messages[0] || 'Laden...');

  useEffect(() => {
    if (messages.length > 1) {
      const interval = setInterval(() => {
        setCurrentMessage(prev => {
          const currentIndex = messages.indexOf(prev);
          const nextIndex = (currentIndex + 1) % messages.length;
          return messages[nextIndex];
        });
      }, 2500); // Change message every 2.5 seconds
      return () => clearInterval(interval);
    }
  }, [messages]);

  return (
    <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm flex flex-col items-center justify-center z-20 rounded-lg animate-fade-in">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-amber-400"></div>
      <p className="mt-4 text-lg font-semibold text-white text-center px-4 transition-opacity duration-500" key={currentMessage}>
        {currentMessage}
      </p>
    </div>
  );
};

export default LoadingOverlay;
