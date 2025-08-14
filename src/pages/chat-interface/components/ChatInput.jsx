import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatInput = ({ onSendMessage, isLoading, selectedModel, disabled = false }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const scrollHeight = textarea.scrollHeight;
      const maxHeight = 120; // 5 lines approximately
      textarea.style.height = Math.min(scrollHeight, maxHeight) + 'px';
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  const getModelInfo = () => {
    const models = {
      'llama-3.1-70b-versatile': { name: 'Llama 3.1 70B', category: 'Advanced' },
      'llama-3.1-8b-instant': { name: 'Llama 3.1 8B', category: 'Quick' },
      'mixtral-8x7b-32768': { name: 'Mixtral 8x7B', category: 'Creative' },
      'gemma-7b-it': { name: 'Gemma 7B', category: 'Instruction' },
      'gemma2-9b-it': { name: 'Gemma 2 9B', category: 'Math' },
      'llama3-groq-70b-8192-tool-use-preview': { name: 'Llama 3 Tool Use', category: 'Tools' },
      'llama3-groq-8b-8192-tool-use-preview': { name: 'Llama 3 8B Tools', category: 'Tools' },
      'llama-guard-3-8b': { name: 'Llama Guard 3', category: 'Safety' },
      'llava-v1.5-7b-4096-preview': { name: 'LLaVA Vision', category: 'Vision' },
      'whisper-large-v3': { name: 'Whisper Large', category: 'Audio' },
      'distil-whisper-large-v3-en': { name: 'Whisper Distilled', category: 'Audio' },
      'llama3-8b-8192': { name: 'Llama 3 8B', category: 'General' },
      'llama3-70b-8192': { name: 'Llama 3 70B', category: 'Advanced' },
      'gemma-2b-it': { name: 'Gemma 2B', category: 'Light' }
    };
    return models[selectedModel] || { name: 'AI Model', category: 'General' };
  };

  const modelInfo = getModelInfo();

  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto">
        {/* Model indicator */}
        <div className="flex items-center justify-center mb-3">
          <div className="flex items-center space-x-2 px-3 py-1 bg-muted rounded-full text-xs">
            <Icon name="Bot" size={14} color="var(--color-primary)" />
            <span className="text-muted-foreground">
              Chatting with <span className="font-medium text-foreground">{modelInfo.name}</span>
            </span>
          </div>
        </div>

        {/* Input form */}
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex items-end space-x-3 bg-card border border-border rounded-2xl p-3 shadow-sm">
            <div className="flex-1 min-h-[40px] flex items-center">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={disabled ? "Please sign in to start chatting..." : `Ask ${modelInfo.name} anything...`}
                disabled={disabled || isLoading}
                className="w-full resize-none border-0 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-0 min-h-[24px] leading-6"
                style={{ height: '24px' }}
                rows={1}
              />
            </div>
            
            <Button
              type="submit"
              variant="default"
              size="icon"
              disabled={!message.trim() || isLoading || disabled}
              loading={isLoading}
              iconName="Send"
              iconSize={16}
              className="flex-shrink-0 w-10 h-10 rounded-xl"
            />
          </div>
        </form>

        {/* Helper text */}
        <div className="text-center mt-2">
          <p className="text-xs text-muted-foreground">
            Press Enter to send, Shift + Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;