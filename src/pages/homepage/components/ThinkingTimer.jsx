import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ThinkingTimer = ({ isVisible, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(15);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setTimeLeft(15);
      setProgress(0);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        const newProgress = ((15 - newTime) / 15) * 100;
        setProgress(newProgress);
        
        if (newTime <= 0) {
          clearInterval(timer);
          onComplete?.();
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="flex items-start space-x-3 mb-6">
      <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
        <Icon name="Brain" size={16} color="white" />
      </div>
      
      <div className="flex-1">
        <div className="bg-card border border-border rounded-2xl rounded-tl-md px-4 py-4 max-w-3xl">
          <div className="flex items-center space-x-3 mb-3">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <span className="text-sm font-medium text-foreground">Deep Thinking Mode</span>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Processing your request...</span>
              <span>{timeLeft}s remaining</span>
            </div>
            
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <p className="text-xs text-muted-foreground leading-relaxed">
              This advanced model is analyzing your request thoroughly to provide the most accurate and comprehensive response.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThinkingTimer; 