import React from 'react';
import Icon from '../../../components/AppIcon';


const EmptyState = ({ selectedModel, onSamplePrompt, user }) => {
  const getModelInfo = () => {
    const models = {
      'llama-3.1-70b-versatile': { 
        name: 'Llama 3.1 70B', 
        category: 'Advanced',
        icon: 'Brain',
        color: 'text-red-600',
        bgColor: 'bg-red-50'
      },
      'llama-3.1-8b-instant': { 
        name: 'Llama 3.1 8B', 
        category: 'Quick',
        icon: 'Zap',
        color: 'text-green-600',
        bgColor: 'bg-green-50'
      },
      'mixtral-8x7b-32768': { 
        name: 'Mixtral 8x7B', 
        category: 'Creative',
        icon: 'Palette',
        color: 'text-purple-600',
        bgColor: 'bg-purple-50'
      },
      'gemma-7b-it': { 
        name: 'Gemma 7B', 
        category: 'Instruction',
        icon: 'BookOpen',
        color: 'text-blue-600',
        bgColor: 'bg-blue-50'
      },
      'gemma2-9b-it': { 
        name: 'Gemma 2 9B', 
        category: 'Math',
        icon: 'Calculator',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50'
      },
      'llama3-groq-70b-8192-tool-use-preview': { 
        name: 'Llama 3 Tool Use', 
        category: 'Tools',
        icon: 'Wrench',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50'
      },
      'llama3-groq-8b-8192-tool-use-preview': { 
        name: 'Llama 3 8B Tools', 
        category: 'Tools',
        icon: 'Settings',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50'
      },
      'llama-guard-3-8b': { 
        name: 'Llama Guard 3', 
        category: 'Safety',
        icon: 'Shield',
        color: 'text-gray-600',
        bgColor: 'bg-gray-50'
      },
      'llava-v1.5-7b-4096-preview': { 
        name: 'LLaVA Vision', 
        category: 'Vision',
        icon: 'Eye',
        color: 'text-pink-600',
        bgColor: 'bg-pink-50'
      },
      'whisper-large-v3': { 
        name: 'Whisper Large', 
        category: 'Audio',
        icon: 'Mic',
        color: 'text-indigo-600',
        bgColor: 'bg-indigo-50'
      },
      'distil-whisper-large-v3-en': { 
        name: 'Whisper Distilled', 
        category: 'Audio',
        icon: 'Volume2',
        color: 'text-indigo-600',
        bgColor: 'bg-indigo-50'
      },
      'llama3-8b-8192': { 
        name: 'Llama 3 8B', 
        category: 'General',
        icon: 'MessageCircle',
        color: 'text-teal-600',
        bgColor: 'bg-teal-50'
      },
      'llama3-70b-8192': { 
        name: 'Llama 3 70B', 
        category: 'Advanced',
        icon: 'Brain',
        color: 'text-red-600',
        bgColor: 'bg-red-50'
      },
      'gemma-2b-it': { 
        name: 'Gemma 2B', 
        category: 'Light',
        icon: 'Feather',
        color: 'text-lime-600',
        bgColor: 'bg-lime-50'
      }
    };
    return models[selectedModel] || { 
      name: 'AI Model', 
      category: 'General',
      icon: 'Bot',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    };
  };

  const getSamplePrompts = (category) => {
    const prompts = {
      'Advanced': [
        "Explain quantum computing in simple terms",
        "Analyze the economic impact of AI on job markets",
        "Compare different philosophical approaches to ethics"
      ],
      'Quick': [
        "What\'s the weather like today?",
        "Give me a quick recipe for pasta",
        "Summarize the latest tech news"
      ],
      'Creative': [
        "Write a short story about time travel",
        "Create a marketing campaign for eco-friendly products",
        "Generate ideas for a mobile app"
      ],
      'Instruction': [
        "How do I learn Python programming?",
        "Step-by-step guide to meditation",
        "Explain how to change a car tire"
      ],
      'Math': [
        "Solve this calculus problem: ∫x²dx",
        "Explain the Pythagorean theorem with examples",
        "Calculate compound interest for $1000 at 5% for 10 years"
      ],
      'Tools': [
        "Help me create a project timeline",
        "Generate a SQL query for user data",
        "Create a budget spreadsheet template"
      ],
      'Safety': [
        "Check if this content is appropriate for children",
        "Identify potential security risks in this code",
        "Review this message for harmful content"
      ],
      'Vision': [
        "Describe what you see in this image",
        "Analyze the composition of this photograph",
        "Identify objects in this picture"
      ],
      'Audio': [
        "Transcribe this audio file",
        "Convert speech to text",
        "Analyze the content of this recording"
      ],
      'General': [
        "Tell me about artificial intelligence",
        "What are the benefits of exercise?",
        "Explain climate change"
      ],
      'Light': [
        "What\'s 2+2?",
        "Say hello in different languages",
        "Give me a fun fact"
      ]
    };
    return prompts[category] || prompts['General'];
  };

  const modelInfo = getModelInfo();
  const samplePrompts = getSamplePrompts(modelInfo.category);

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Model showcase */}
        <div className="space-y-4">
          <div className={`w-20 h-20 ${modelInfo.bgColor} rounded-2xl flex items-center justify-center mx-auto`}>
            <Icon name={modelInfo.icon} size={32} color={modelInfo.color.replace('text-', 'var(--color-')} />
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Ready to chat with {modelInfo.name}
            </h2>
            <p className="text-muted-foreground">
              {user 
                ? `Welcome back! Start a conversation with this ${modelInfo.category.toLowerCase()} AI model.`
                : `You're in anonymous mode. Sign in to save your conversations and access more features.`
              }
            </p>
          </div>
        </div>

        {/* Sample prompts */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Try these sample prompts:</h3>
          <div className="grid gap-3 md:grid-cols-1">
            {samplePrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => onSamplePrompt(prompt)}
                className="p-4 text-left bg-card border border-border rounded-xl hover:bg-muted transition-colors duration-150 breathing-card micro-interaction"
              >
                <div className="flex items-start space-x-3">
                  <Icon name="MessageSquare" size={16} color="var(--color-muted-foreground)" className="mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{prompt}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <Icon name="Zap" size={20} color="var(--color-primary)" />
            </div>
            <h4 className="font-medium text-foreground">Fast Responses</h4>
            <p className="text-xs text-muted-foreground">Get instant answers to your questions</p>
          </div>
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
              <Icon name="Brain" size={20} color="var(--color-accent)" />
            </div>
            <h4 className="font-medium text-foreground">Smart AI</h4>
            <p className="text-xs text-muted-foreground">Powered by advanced language models</p>
          </div>
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto">
              <Icon name="Shield" size={20} color="var(--color-success)" />
            </div>
            <h4 className="font-medium text-foreground">Secure & Private</h4>
            <p className="text-xs text-muted-foreground">Your conversations are protected</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;