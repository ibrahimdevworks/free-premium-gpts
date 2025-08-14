import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ModelSelector = ({ selectedModel, onModelSelect, isMobile = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const models = [
    // Deep Thinking Models (15s timer for inputs > 10 words)
    {
      id: 'llama-3.1-70b-versatile',
      name: 'Llama 3.1 70B Versatile',
      description: 'Most capable model for complex reasoning and analysis',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'llama-3.1-70b-instruct',
      name: 'Llama 3.1 70B Instruct',
      description: 'Advanced instruction following and complex tasks',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'llama-3.1-405b-reason',
      name: 'Llama 3.1 405B Reason',
      description: 'Largest reasoning model for complex problem solving',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'llama-3.1-70b-tool-use',
      name: 'Llama 3.1 70B Tool Use',
      description: 'Advanced function calling and tool integration',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'qwen2.5-72b-instruct',
      name: 'Qwen 2.5 72B Instruct',
      description: 'Large multilingual model for complex reasoning',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'qwen2.5-32b-instruct',
      name: 'Qwen 2.5 32B Instruct',
      description: 'High-performance reasoning and analysis',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: false
    },
    {
      id: 'qwen2.5-14b-instruct',
      name: 'Qwen 2.5 14B Instruct',
      description: 'Balanced reasoning with good performance',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: false
    },
    {
      id: 'gemma-2-27b-it',
      name: 'Gemma 2 27B IT',
      description: 'Google\'s advanced reasoning model',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'mixtral-8x7b-32768',
      name: 'Mixtral 8x7B 32K',
      description: 'Excellent for creative writing and code generation',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: false
    },
    {
      id: 'mixtral-8x7b-instruct-v0.1',
      name: 'Mixtral 8x7B Instruct',
      description: 'Advanced instruction following with creativity',
      category: 'Deep Thinking',
      isDeepThinking: true,
      isAdvanced: false
    },

    // Quick Models (Instant responses)
    {
      id: 'llama-3.1-8b-instant',
      name: 'Llama 3.1 8B Instant',
      description: 'Fast responses for general conversations',
      category: 'Quick',
      isDeepThinking: false,
      isAdvanced: false
    },
    {
      id: 'llama-3.1-8b-instruct',
      name: 'Llama 3.1 8B Instruct',
      description: 'Quick instruction following and tasks',
      category: 'Quick',
      isDeepThinking: false,
      isAdvanced: false
    },
    {
      id: 'llama-3.1-8b-tool-use',
      name: 'Llama 3.1 8B Tool Use',
      description: 'Fast tool use and function calling',
      category: 'Quick',
      isDeepThinking: false,
      isAdvanced: false
    },
    {
      id: 'gemma-7b-it',
      name: 'Gemma 7B IT',
      description: 'Optimized for instruction following',
      category: 'Quick',
      isDeepThinking: false,
      isAdvanced: false
    },
    {
      id: 'qwen2.5-7b-instruct',
      name: 'Qwen 2.5 7B Instruct',
      description: 'Fast multilingual conversations',
      category: 'Quick',
      isDeepThinking: false,
      isAdvanced: false
    }
  ];

  const currentModel = models.find(m => m.id === selectedModel) || models[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleModelSelect = (model) => {
    onModelSelect(model);
    setIsOpen(false);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Deep Thinking': 'bg-red-100 text-red-700',
      'Quick': 'bg-green-100 text-green-700',
      'Advanced': 'bg-blue-100 text-blue-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  if (isMobile) {
  return (
      <div className="relative w-full" ref={dropdownRef}>
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full justify-between h-12"
          iconName="ChevronDown"
          iconPosition="right"
          iconSize={16}
        >
          <div className="flex flex-col items-start">
            <span className="text-sm font-medium">{currentModel.name}</span>
            <span className="text-xs text-muted-foreground">{currentModel.category}</span>
          </div>
        </Button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-content shadow-layered backdrop-blur-custom z-50 max-h-80 overflow-y-auto">
            <div className="p-2">
              <div className="text-xs font-medium text-muted-foreground px-3 py-2 uppercase tracking-wide">
                Select AI Model
              </div>
              {models.map((model) => (
                <button
                  key={model.id}
                  onClick={() => handleModelSelect(model)}
                  className={`w-full text-left px-3 py-3 rounded-interactive hover:bg-muted transition-colors duration-150 ${
                    selectedModel === model.id ? 'bg-accent/10 border-l-2 border-accent' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-sm">{model.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getCategoryColor(model.category)}`}>
                          {model.category}
                        </span>
                        {model.isDeepThinking && (
                          <Icon name="Brain" size={12} color="var(--color-primary)" />
                        )}
                        {model.isAdvanced && (
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                            Advanced
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {model.description}
                      </p>
                    </div>
                    {selectedModel === model.id && (
                      <Icon name="Check" size={16} color="var(--color-accent)" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="min-w-[240px] justify-between"
        iconName="ChevronDown"
        iconPosition="right"
        iconSize={16}
      >
        <div className="flex items-center space-x-2">
          <div className="flex flex-col items-start">
            <span className="text-sm font-medium">{currentModel.name}</span>
            <span className="text-xs text-muted-foreground">{currentModel.category}</span>
          </div>
          {currentModel.isDeepThinking && (
            <Icon name="Brain" size={14} color="var(--color-primary)" />
          )}
          {currentModel.isAdvanced && (
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
              Advanced
            </span>
          )}
        </div>
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-96 bg-popover border border-border rounded-content shadow-layered backdrop-blur-custom z-50 max-h-96 overflow-y-auto">
          <div className="p-2">
            <div className="text-xs font-medium text-muted-foreground px-3 py-2 uppercase tracking-wide">
              Select AI Model
            </div>
            {models.map((model) => (
              <button
                key={model.id}
                onClick={() => handleModelSelect(model)}
                className={`w-full text-left px-3 py-3 rounded-interactive hover:bg-muted transition-colors duration-150 ${
                  selectedModel === model.id ? 'bg-accent/10 border-l-2 border-accent' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-sm">{model.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getCategoryColor(model.category)}`}>
                        {model.category}
                      </span>
                      {model.isDeepThinking && (
                        <Icon name="Brain" size={12} color="var(--color-primary)" />
                      )}
                      {model.isAdvanced && (
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                          Advanced
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {model.description}
                    </p>
                  </div>
                  {selectedModel === model.id && (
                    <Icon name="Check" size={16} color="var(--color-accent)" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ModelSelector;