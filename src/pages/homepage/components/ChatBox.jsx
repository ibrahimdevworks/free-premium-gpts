import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ModelSelector from './ModelSelector';
import ThinkingTimer from './ThinkingTimer';
import { GROQ_MODELS, shouldUseTimer } from '../../../utils/groqService';
import groqService from '../../../utils/groqService';
import interactionService from '../../../utils/interactionService';

const ChatBox = ({ user }) => {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [selectedModel, setSelectedModel] = useState('llama-3.1-8b-instant');
  const [isLoading, setIsLoading] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [response, setResponse] = useState('');

  const handleSendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const startTime = Date.now();
    setIsLoading(true);
    setResponse('');

    // Check if this requires deep thinking timer (10+ words)
    const wordCount = message.trim().split(/\s+/).length;
    const requiresTimer = shouldUseTimer(selectedModel, wordCount);
    
    if (requiresTimer) {
      setIsThinking(true);
    }

    try {
      const result = await groqService.sendMessage(message, selectedModel);
      const endTime = Date.now();
      const responseTime = endTime - startTime;

      if (result.success) {
        // If deep thinking, wait for timer to complete
        if (requiresTimer) {
          setTimeout(() => {
            setIsThinking(false);
            setResponse(result.content);
          }, 15000);
        } else {
          setResponse(result.content);
        }

        // Record interaction if user is logged in
        if (user?.id) {
          const sessionId = interactionService.getSessionId();
          await interactionService.recordChatInteraction(
            user.id,
            sessionId,
            message,
            result.content,
            selectedModel,
            responseTime
          );
        }
      } else {
        setResponse('Sorry, I encountered an error processing your request. Please try again.');
      }
    } catch (error) {
      console.log('Error sending message:', error);
      setResponse('Something went wrong. Please try again later.');
    } finally {
      if (!requiresTimer) {
        setIsLoading(false);
      } else {
        // Wait for thinking timer to complete
        setTimeout(() => {
          setIsLoading(false);
        }, requiresTimer ? 15000 : 0);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleTryFullChat = () => {
    if (!user) {
      navigate('/login-screen');
    } else {
      navigate('/chat-interface');
    }
  };

  const handleModelSelect = (model) => {
    setSelectedModel(model.id);
  };

  const selectedModelData = GROQ_MODELS[selectedModel];
  const wordCount = message.trim().split(/\s+/).length;
  const requiresTimer = shouldUseTimer(selectedModel, wordCount);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Model Selector */}
      <div className="mb-4">
        <ModelSelector
          selectedModel={selectedModel}
          onModelSelect={handleModelSelect}
        />
      </div>

      {/* Chat Input */}
      <div className="border border-border rounded-lg p-4 bg-card">
        <div className="flex flex-col gap-3">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here... (Press Enter to send)"
            className="w-full min-h-[100px] p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-accent/50 bg-background"
            disabled={isLoading}
          />
          
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">
              Using: <span className="font-medium text-accent">{selectedModelData?.name}</span>
              {requiresTimer && (
                <span className="ml-2 text-orange-600">• Will use 15s thinking timer ({wordCount} words)</span>
              )}
            </div>
            
            <button
              onClick={handleSendMessage}
              disabled={!message.trim() || isLoading}
              className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-lg font-medium hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              Send
            </button>
          </div>
        </div>
      </div>

      {/* Thinking Timer */}
      {isThinking && (
        <ThinkingTimer
          isVisible={isThinking}
          onComplete={() => setIsThinking(false)}
        />
      )}

      {/* Response */}
      {response && (
        <div className="mt-4 p-4 bg-accent/5 border border-accent/20 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
              <span className="text-xs text-accent-foreground font-bold">AI</span>
            </div>
            <span className="text-sm font-medium text-accent">
              {selectedModelData?.name}
            </span>
          </div>
          <div className="text-foreground whitespace-pre-wrap">
            {response}
          </div>
          
          {/* Try Full Chat Button */}
          <div className="mt-4 pt-3 border-t border-accent/20">
            <button
              onClick={handleTryFullChat}
              className="text-accent hover:text-accent/80 font-medium text-sm transition-colors"
            >
              {user ? 'Continue in Full Chat Interface →' : 'Sign in for Full Chat Experience →'}
            </button>
          </div>
        </div>
      )}

      {/* Preview Mode Notice */}
      {!user && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-center">
          <p className="text-sm text-blue-700">
            <strong>Preview Mode:</strong> Sign in to save chat history, access all features, and enjoy unlimited conversations.
          </p>
        </div>
      )}
    </div>
  );
};

export default ChatBox;