import React from 'react';

const ModelTable = () => {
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

  const getCategoryBadge = (category, badge) => {
    const baseClasses = 'inline-block px-2 py-1 rounded-full text-xs font-medium border';
    
    if (category === 'Production') {
      return `${baseClasses} bg-green-100 text-green-800 border-green-200`;
    } else if (category === 'Experimental') {
      return `${baseClasses} bg-blue-100 text-blue-800 border-blue-200`;
    }
    
    return `${baseClasses} bg-gray-100 text-gray-800 border-gray-200`;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-border rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-accent/10">
            <th className="border border-border p-4 text-left font-semibold text-foreground">
              Model Name
            </th>
            <th className="border border-border p-4 text-left font-semibold text-foreground">
              Badge
            </th>
            <th className="border border-border p-4 text-left font-semibold text-foreground">
              Description
            </th>
            <th className="border border-border p-4 text-left font-semibold text-foreground">
              Type
            </th>
          </tr>
        </thead>
        <tbody>
          {models.map((model, index) => (
            <tr key={index} className="hover:bg-accent/5 transition-colors">
              <td className="border border-border p-4">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-accent">
                    {model.name}
                  </span>
                  {model.isAdvanced && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                      Advanced
                  </span>
                  )}
                </div>
              </td>
              <td className="border border-border p-4">
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getCategoryBadge(model.category, model.badge)}`}>
                  {model.badge} {model.category}
                </span>
              </td>
              <td className="border border-border p-4 text-muted-foreground">
                {model.description}
              </td>
              <td className="border border-border p-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono">
                    {model.id}
                  </span>
                  {model.isDeepThinking && (
                    <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                      15s Timer (&gt;10 words)
                    </span>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Badge Legend */}
      <div className="mt-6 p-4 bg-muted/20 rounded-lg">
        <h3 className="font-semibold text-foreground mb-3">Badge Legend</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">🟢 ✅</span>
            <div>
              <div className="font-medium text-sm">Green Badge (✅ Reliable Models)</div>
              <div className="text-xs text-muted-foreground">Safe for business use, long‑term support</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🔵 🧪</span>
            <div>
              <div className="font-medium text-sm">Blue Badge (🧪 Experimental Models)</div>
              <div className="text-xs text-muted-foreground">Preview/experimental, might change or be removed later</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelTable;