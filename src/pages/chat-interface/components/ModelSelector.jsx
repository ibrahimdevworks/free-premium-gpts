import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ModelSelector = ({ selectedModel, onModelSelect, isMobile = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

    const models = [
    // Production Models (Green Badge - ✅ Reliable Models)
    {
      id: 'gemma2-9b-it',
      name: 'Gemma 2 – Smart Writer (Google)',
      description: 'A balanced, reliable model for general chat & writing tasks.',
      category: 'Production',
      badge: '🟢 ✅',
      isDeepThinking: false,
      isAdvanced: false
    },
    {
      id: 'llama-3.1-8b-instant',
      name: 'Llama 3.1 – Fast Responder (Meta)',
      description: 'Quick replies and light conversation with good accuracy.',
      category: 'Production',
      badge: '🟢 ✅',
      isDeepThinking: false,
      isAdvanced: false
    },
    {
      id: 'llama-3.3-70b-versatile',
      name: 'Llama 3.3 – Deep Thinker (Meta)',
      description: 'Handles complex reasoning and long-form answers.',
      category: 'Production',
      badge: '🟢 ✅',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'llama-guard-4',
      name: 'Llama Guard 4 – Safety Filter (Meta)',
      description: 'Focused on moderation & safety, screens harmful content.',
      category: 'Production',
      badge: '🟢 ✅',
      isDeepThinking: false,
      isAdvanced: false
    },

    // Experimental Models (Blue Badge - 🧪 Experimental Models)
    {
      id: 'deepseek-r1',
      name: 'DeepSeek R1 – Research Mode (Meta)',
      description: 'Experimental model for advanced reasoning & testing.',
      category: 'Experimental',
      badge: '🔵 🧪',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'meta-llama/llama-4-maverick-17b-128e-instruct',
      name: 'Llama 4 Maverick – Experimental Brain (Meta)',
      description: 'Cutting-edge Meta model for unique, creative outputs.',
      category: 'Experimental',
      badge: '🔵 🧪',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'meta-llama/llama-4-scout-17b-16e-instruct',
      name: 'Llama 4 Scout – Experimental Helper (Meta)',
      description: 'Good for assisting and testing new instructions.',
      category: 'Experimental',
      badge: '🔵 🧪',
      isDeepThinking: true,
      isAdvanced: false
    },
    {
      id: 'llama-prompt-guard-22m',
      name: 'Llama Prompt Guard 22M – Lightweight Filter',
      description: 'Small model for basic prompt safety checks.',
      category: 'Experimental',
      badge: '🔵 🧪',
      isDeepThinking: false,
      isAdvanced: false
    },
    {
      id: 'llama-prompt-guard-86m',
      name: 'Llama Prompt Guard 86M – Safety Plus',
      description: 'Stronger safety & moderation filter in testing phase.',
      category: 'Experimental',
      badge: '🔵 🧪',
      isDeepThinking: false,
      isAdvanced: false
    },
    {
      id: 'moonshotai/kimi-k2-instruct',
      name: 'Moonshot K2 – Creative Explorer',
      description: 'Great for brainstorming & creative writing experiments.',
      category: 'Experimental',
      badge: '🔵 🧪',
      isDeepThinking: true,
      isAdvanced: true
    },
    {
      id: 'qwen/qwen3-32b',
      name: 'Qwen 3 – Global Thinker (Alibaba)',
      description: 'Large multilingual model for diverse, advanced tasks.',
      category: 'Experimental',
      badge: '🔵 🧪',
      isDeepThinking: true,
      isAdvanced: true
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
      'Production': 'bg-green-100 text-green-700',
      'Experimental': 'bg-blue-100 text-blue-700',
      'Deep Thinking': 'bg-red-100 text-red-700',
      'Quick': 'bg-blue-100 text-blue-700',
      'Advanced': 'bg-purple-100 text-purple-700'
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
            <span className="text-xs text-muted-foreground">{currentModel.badge} {currentModel.category}</span>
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
                          {model.badge} {model.category}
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
            <span className="text-xs text-muted-foreground">{currentModel.badge} {currentModel.category}</span>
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
                        {model.badge} {model.category}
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