import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import ModelSelector from './ModelSelector';

const ChatHeader = ({ 
  selectedModel, 
  onModelSelect, 
  onClearChat, 
  messageCount = 0,
  user,
  isMobile = false 
}) => {
  const getModelInfo = () => {
    const models = {
      // Production Models
      'llama-3.1-8b-instant': { name: 'Llama 3.1 8B Instant', category: 'Production', isDeepThinking: false },
      'llama-3.3-70b-versatile': { name: 'Llama 3.3 70B Versatile', category: 'Production', isDeepThinking: true },
      'gemma2-9b-it': { name: 'Gemma 2 9B IT', category: 'Production', isDeepThinking: false },
      
      // Preview Models
      'meta-llama/llama-4-maverick-17b-128e-instruct': { name: 'Llama 4 Maverick 17B', category: 'Preview', isDeepThinking: true },
      'meta-llama/llama-4-scout-17b-16e-instruct': { name: 'Llama 4 Scout 17B', category: 'Preview', isDeepThinking: true },
      'moonshotai/kimi-k2-instruct': { name: 'Kimi K2 Instruct', category: 'Preview', isDeepThinking: true },
      'qwen/qwen3-32b': { name: 'Qwen 3 32B', category: 'Preview', isDeepThinking: true }
    };
    return models[selectedModel] || { name: 'AI Model', category: 'General', isDeepThinking: false };
  };

  const modelInfo = getModelInfo();

  if (isMobile) {
    return (
      <div className="bg-background/95 backdrop-blur-custom border-b border-border p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="MessageSquare" size={20} color="var(--color-primary)" />
            <h1 className="text-lg font-semibold">Chat Interface</h1>
          </div>
          
          {messageCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearChat}
              iconName="Trash2"
              iconSize={16}
            >
              Clear
            </Button>
          )}
        </div>

        <ModelSelector
          selectedModel={selectedModel}
          onModelSelect={onModelSelect}
          isMobile={true}
        />

        {modelInfo.isDeepThinking && (
          <div className="flex items-center space-x-2 px-3 py-2 bg-primary/10 rounded-lg">
            <Icon name="Brain" size={14} color="var(--color-primary)" />
            <span className="text-xs text-primary font-medium">Deep Thinking Model</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-background/95 backdrop-blur-custom border-b border-border p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Icon name="MessageSquare" size={24} color="var(--color-primary)" />
            <div>
              <h1 className="text-xl font-semibold">Chat Interface</h1>
              <p className="text-sm text-muted-foreground">
                {user ? `Welcome back, ${user.name}` : 'Anonymous session'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {messageCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={onClearChat}
                iconName="Trash2"
                iconSize={16}
              >
                Clear Chat ({messageCount})
              </Button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <ModelSelector
            selectedModel={selectedModel}
            onModelSelect={onModelSelect}
            isMobile={false}
          />

          {modelInfo.isDeepThinking && (
            <div className="flex items-center space-x-2 px-3 py-2 bg-primary/10 rounded-lg">
              <Icon name="Brain" size={16} color="var(--color-primary)" />
              <span className="text-sm text-primary font-medium">Deep Thinking Enabled</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;