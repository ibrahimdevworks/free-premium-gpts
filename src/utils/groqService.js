const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

// GROQ Model configurations based on official documentation
export const GROQ_MODELS = {
  // Production Models (Recommended for production use)
  'llama-3.1-8b-instant': {
    id: 'llama-3.1-8b-instant',
    name: 'Llama 3.1 8B Instant',
    description: 'Fast responses for general conversations (Production)',
    category: 'quick',
    isDefault: true
  },
  'llama-3.3-70b-versatile': {
    id: 'llama-3.3-70b-versatile',
    name: 'Llama 3.3 70B Versatile',
    description: 'Most capable model for complex reasoning and analysis (Production)',
    category: 'deep_thinking',
    requiresTimer: true,
    timerThreshold: 10
  },
  'gemma2-9b-it': {
    id: 'gemma2-9b-it',
    name: 'Gemma 2 9B IT',
    description: 'Google\'s optimized instruction following model (Production)',
    category: 'quick'
  },

  // Preview Models (For evaluation, may be discontinued)
  'meta-llama/llama-4-maverick-17b-128e-instruct': {
    id: 'meta-llama/llama-4-maverick-17b-128e-instruct',
    name: 'Llama 4 Maverick 17B 128E Instruct',
    description: 'Advanced instruction following with extended context (Preview)',
    category: 'deep_thinking',
    requiresTimer: true,
    timerThreshold: 10
  },
  'meta-llama/llama-4-scout-17b-16e-instruct': {
    id: 'meta-llama/llama-4-scout-17b-16e-instruct',
    name: 'Llama 4 Scout 17B 16E Instruct',
    description: 'Scout model for exploration and analysis (Preview)',
    category: 'deep_thinking',
    requiresTimer: true,
    timerThreshold: 10
  },
  'moonshotai/kimi-k2-instruct': {
    id: 'moonshotai/kimi-k2-instruct',
    name: 'Kimi K2 Instruct',
    description: 'Moonshot AI\'s state-of-the-art MoE model with 1T parameters (Preview)',
    category: 'deep_thinking',
    requiresTimer: true,
    timerThreshold: 10
  },
  'qwen/qwen3-32b': {
    id: 'qwen/qwen3-32b',
    name: 'Qwen 3 32B',
    description: 'Latest Qwen model with advanced reasoning and multilingual support (Preview)',
    category: 'deep_thinking',
    requiresTimer: true,
    timerThreshold: 10
  }
};

export const getModelsByCategory = () => {
  const categories = {
    deep_thinking: [],
    quick: [],
    advanced: []
  };

  Object.values(GROQ_MODELS).forEach(model => {
    if (categories[model.category]) {
      categories[model.category].push(model);
    }
  });

  return categories;
};

export const getDefaultModel = () => {
  return Object.values(GROQ_MODELS).find(model => model.isDefault) || GROQ_MODELS['llama-3.1-8b-instant'];
};

export const isDeepThinkingModel = (modelId) => {
  const model = GROQ_MODELS[modelId];
  return model?.requiresTimer || false;
};

export const shouldUseTimer = (modelId, inputLength) => {
  const model = GROQ_MODELS[modelId];
  if (!model?.requiresTimer) return false;
  return inputLength > (model.timerThreshold || 10);
};

const groqService = {
  async sendMessage(message, modelId, conversationHistory = [], options = {}) {
    try {
      console.log('🤖 GROQ Service: Starting message send');
      console.log('🤖 GROQ Service: API Key available:', !!GROQ_API_KEY);
      console.log('🤖 GROQ Service: Model ID:', modelId);
      console.log('🤖 GROQ Service: Conversation history length:', conversationHistory.length);
      
      if (!GROQ_API_KEY) {
        console.log('❌ GROQ Service: No API key found, using mock response');
        return await this.getMockResponse(message, modelId, conversationHistory);
      }

      const model = GROQ_MODELS[modelId] || GROQ_MODELS['llama-3.1-8b-instant'];
      console.log('🤖 GROQ Service: Using model:', model.name);
      console.log('🤖 GROQ Service: Model ID for API:', model.id);
      
      // Build messages array with conversation history
      const messages = [];
      
      // Add conversation history
      conversationHistory.forEach(msg => {
        messages.push({
          role: msg.isUser ? 'user' : 'assistant',
          content: msg.content
        });
      });
      
      // Add current message
      messages.push({
        role: 'user',
        content: message
      });
      
      console.log('🤖 GROQ Service: Total messages to send:', messages.length);
      
      const requestBody = {
        model: model.id,
        messages: messages,
        max_tokens: options.maxTokens || 2048,
        temperature: options.temperature || 0.7,
        stream: false
      };
      
      console.log('🤖 GROQ Service: Sending request to GROQ API...');
      
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      console.log('🤖 GROQ Service: Response status:', response.status);
      console.log('🤖 GROQ Service: Response ok:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ GROQ Service: API Error Response:', errorText);
        console.error('❌ GROQ Service: Failed model:', model.id);
        throw new Error(`GROQ API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();
      console.log('✅ GROQ Service: API Response received');
      
      if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        console.error('❌ GROQ Service: Invalid response format:', data);
        throw new Error('Invalid response format from GROQ API');
      }

      console.log('✅ GROQ Service: Successfully processed response');
      return {
        success: true,
        content: data.choices[0].message.content,
        model: model.name,
        usage: data.usage
      };

    } catch (error) {
      console.error('❌ GROQ Service: Error occurred:', error);
      console.log('🔄 GROQ Service: Falling back to mock response');
      
      // Fallback to mock response on error
      return await this.getMockResponse(message, modelId, conversationHistory);
    }
  },

  async getMockResponse(message, modelId, conversationHistory = []) {
    // Simulate API delay
    const model = GROQ_MODELS[modelId] || GROQ_MODELS['llama-3.1-8b-instant'];
    const delay = model.requiresTimer ? 2000 : 1000;
    
    await new Promise(resolve => setTimeout(resolve, delay));

    // Create context-aware mock responses
    const hasHistory = conversationHistory.length > 0;
    const contextInfo = hasHistory ? `\n\nI can see from our conversation that we've been discussing: ${conversationHistory.length} previous messages. ` : '';

    // Mock responses based on model category with proper markdown formatting
    const mockResponses = {
      'llama-3.1-70b-versatile': `# 🧠 Deep Thinking Analysis

## Processing: "${message}"${contextInfo}

This is a **complex question** that deserves thorough consideration. Let me provide you with a comprehensive analysis that examines multiple perspectives, underlying assumptions, and potential implications.

### Deep Analysis Framework

**1. Fundamental Aspects**
- The core elements of your inquiry reveal several layers of complexity
- Understanding the root cause and primary factors involved

**2. Contextual Framework**
- Examining the broader context helps illuminate key factors
- Considering environmental and situational variables

**3. Multiple Perspectives**
- Different viewpoints offer valuable insights
- Exploring various angles and approaches

**4. Synthesis**
- Bringing together various elements for a holistic understanding
- Creating a comprehensive view of the situation

### Key Insights
> This thoughtful approach ensures we address not just the surface question, but the deeper implications and connections.

Would you like me to elaborate on any specific aspect of this analysis?`,
      
      'llama-3.1-405b-reason': `# 🧠 Advanced Reasoning Mode

## Processing: "${message}"${contextInfo}

This requires the **most sophisticated analysis** available. As the largest reasoning model, I'm examining your question through multiple analytical frameworks.

### Comprehensive Analysis

**1. Logical Structure**
- Breaking down the problem into fundamental components
- Identifying core elements and their relationships

**2. Causal Relationships**
- Identifying underlying cause-and-effect patterns
- Understanding the chain of events and influences

**3. Alternative Perspectives**
- Considering multiple viewpoints and approaches
- Exploring different angles and interpretations

**4. Synthesis**
- Integrating diverse insights into a coherent understanding
- Creating a unified view from multiple sources

**5. Implications**
- Exploring broader consequences and applications
- Understanding the ripple effects and future impact

### Advanced Reasoning Process

The **405B parameter model** enables me to process complex information with unprecedented depth. I'm considering not just the immediate question, but the broader context, historical patterns, and future implications.

---

**This level of analysis ensures the most comprehensive and thoughtful response possible.** What aspects would you like me to explore further?`,
      
      'gemma-2-27b-it': `# 🔬 Google Advanced Analysis

## Processing: "${message}"${contextInfo}

As **Google's advanced reasoning model**, I'm applying sophisticated analytical frameworks to your complex question:

### Scientific Approach
- **Systematic problem decomposition**
- **Evidence-based analysis**
- **Hypothesis testing methodology**
- **Empirical validation consideration**

### Advanced Reasoning
- **Multi-dimensional analysis**
- **Cross-disciplinary insights**
- **Quantitative and qualitative synthesis**
- **Future-oriented implications**

### Analysis Framework

**1. Data Collection**
- Gathering relevant information and context
- Identifying key data points and sources

**2. Pattern Recognition**
- Identifying underlying patterns and trends
- Understanding relationships between variables

**3. Hypothesis Formation**
- Developing testable hypotheses
- Creating theoretical frameworks

**4. Validation**
- Testing assumptions and conclusions
- Ensuring accuracy and reliability

This rigorous analytical approach ensures the most **accurate and well-reasoned response**. What specific aspects would you like me to explore further?`,

      'qwen2.5-72b-instruct': `# 🌍 Multilingual Advanced Analysis

## Processing: "${message}"${contextInfo}

As a **large multilingual model**, I'm analyzing your question with global perspective and cultural sensitivity. This complex inquiry requires:

### Multilingual Understanding
- **Cross-cultural context analysis**
- **Language-specific nuance consideration**
- **Global perspective integration**

### Advanced Reasoning
- **Comprehensive problem decomposition**
- **Multiple analytical frameworks**
- **Cultural and linguistic sensitivity**
- **Broader implications exploration**

### Key Capabilities
| Feature | Description |
|---------|-------------|
| **Multilingual** | Support for multiple languages and cultures |
| **Contextual** | Understanding of cultural nuances |
| **Comprehensive** | Full analysis across multiple dimensions |
| **Sensitive** | Cultural and linguistic awareness |

This sophisticated analysis ensures responses that are both **technically accurate** and **culturally appropriate**. How would you like me to elaborate on any particular aspect?`,

      'llama-3.1-8b-instant': `# Quick Response

Thanks for your question! Here's a quick response to: **"${message}"**${contextInfo}

## Key Points
- As the default **Quick model**, I'm designed for fast, efficient conversations
- I can help you with everyday topics, quick questions, and provide immediate assistance
- No delay in processing - instant responses for your needs

## What I Can Help With
* General questions and discussions
* Quick problem-solving
* Everyday assistance
* Fast information retrieval

Is there anything specific you'd like me to clarify or expand on?`,

      default: `# Hello! 👋

I'm an **AI assistant** powered by **GROQ Cloud technology**. You asked: **"${message}"**${contextInfo}

## About Me
I'm here to help you with a wide range of tasks. Each model in the **Free Premium Gpts platform** offers unique capabilities tailored to different needs.

### What I Can Do
* Answer questions and provide information
* Help with problem-solving and analysis
* Assist with various tasks and projects
* Provide detailed explanations and insights

### Getting Started
1. **Ask me anything** - I'm here to help!
2. **Be specific** - The more details, the better I can assist
3. **Follow up** - I remember our conversation context

**How can I assist you further today?**`
    };

    const response = mockResponses[modelId] || mockResponses.default;
    
    return {
      success: true,
      content: response,
      model: model.name,
      isMock: true
    };
  },

  // Get all available models
  getAllModels() {
    return Object.values(GROQ_MODELS);
  },

  // Get model by ID
  getModel(modelId) {
    return GROQ_MODELS[modelId] || null;
  }
};

export default groqService;