import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import MessageBubble from './components/MessageBubble';
import ChatInput from './components/ChatInput';
import ThinkingTimer from './components/ThinkingTimer';
import ChatHeader from './components/ChatHeader';
import EmptyState from './components/EmptyState';
import ModelSelector from './components/ModelSelector';
import groqService, { shouldUseTimer } from '../../utils/groqService';
import interactionService from '../../utils/interactionService';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ChatInterface = () => {
  const navigate = useNavigate();
  const { user, loading, signOut, userProfile } = useAuth();
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  
  // State management
  const [selectedModel, setSelectedModel] = useState('llama-3.1-8b-instant');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [chats, setChats] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Initialize component
  useEffect(() => {
    // Check mobile viewport
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setIsSidebarOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Load saved chats
    loadChats();

    // Load saved model selection
    const savedModel = localStorage.getItem('selectedModel');
    if (savedModel) {
      setSelectedModel(savedModel);
    }
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Load chats from localStorage
  const loadChats = () => {
    try {
      const savedChats = localStorage.getItem('chats');
      if (savedChats) {
        const parsedChats = JSON.parse(savedChats);
        setChats(parsedChats);
        
        // If there are chats, select the first one
        if (parsedChats.length > 0 && !currentChatId) {
          setCurrentChatId(parsedChats[0].id);
          loadMessages(parsedChats[0].id);
        } else if (parsedChats.length === 0) {
          // If no chats exist, create a new one automatically
          createNewChat();
        }
      } else {
        // If no chats exist, create a new one automatically
        createNewChat();
      }
    } catch (error) {
      console.log('Error loading chats:', error);
      // If there's an error, create a new chat
      createNewChat();
    }
  };

  // Load messages for a specific chat
  const loadMessages = (chatId) => {
    try {
      const savedMessages = localStorage.getItem(`messages_${chatId}`);
      if (savedMessages) {
        setMessages(JSON.parse(savedMessages));
      } else {
        setMessages([]);
      }
    } catch (error) {
      console.log('Error loading messages:', error);
      setMessages([]);
    }
  };

  // Save chats to localStorage
  const saveChats = (newChats) => {
    localStorage.setItem('chats', JSON.stringify(newChats));
  };

  // Save messages to localStorage
  const saveMessages = (chatId, messages) => {
    if (chatId && messages.length > 0) {
      localStorage.setItem(`messages_${chatId}`, JSON.stringify(messages));
    }
  };

  // Save selected model
  useEffect(() => {
    localStorage.setItem('selectedModel', selectedModel);
  }, [selectedModel]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Create new chat
  const createNewChat = () => {
    const newChatId = `chat_${Date.now()}`;
    const newChat = {
      id: newChatId,
      title: 'New Chat',
      createdAt: new Date().toISOString(),
      model: selectedModel,
      messageCount: 0
    };

    const updatedChats = [newChat, ...chats];
    setChats(updatedChats);
    saveChats(updatedChats);
    
    setCurrentChatId(newChatId);
    setMessages([]);
    
    // Close sidebar on mobile
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  };

  // Select chat
  const selectChat = (chatId) => {
    setCurrentChatId(chatId);
    loadMessages(chatId);
    
    // Close sidebar on mobile
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  };

  // Delete chat
  const deleteChat = (chatId) => {
    const updatedChats = chats.filter(chat => chat.id !== chatId);
    setChats(updatedChats);
    saveChats(updatedChats);
    
    // Remove messages from localStorage
    localStorage.removeItem(`messages_${chatId}`);
    
    // If we deleted the current chat, select the first available chat or create new
    if (currentChatId === chatId) {
      if (updatedChats.length > 0) {
        selectChat(updatedChats[0].id);
      } else {
        createNewChat();
      }
    }
  };

  // Update chat title
  const updateChatTitle = (chatId, title) => {
    const updatedChats = chats.map(chat => 
      chat.id === chatId ? { ...chat, title } : chat
    );
    setChats(updatedChats);
    saveChats(updatedChats);
  };

  const handleSendMessage = async (message) => {
    if (!message.trim() || isLoading) return;

    // If no current chat, create one automatically
    if (!currentChatId) {
      createNewChat();
      // Wait a moment for the chat to be created
      setTimeout(() => {
        handleSendMessage(message);
      }, 100);
      return;
    }

    const startTime = Date.now();

    // Add user message
    const userMessage = {
      id: Date.now(),
      content: message,
      isUser: true,
      timestamp: new Date(),
      chatId: currentChatId
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    saveMessages(currentChatId, updatedMessages);
    setIsLoading(true);

    // Update chat title if it's the first message
    if (messages.length === 0) {
      const title = message.length > 50 ? message.substring(0, 50) + '...' : message;
      updateChatTitle(currentChatId, title);
    }

    // Check if this requires deep thinking timer (10+ words)
    const wordCount = message.trim().split(/\s+/).length;
    const requiresThinking = shouldUseTimer(selectedModel, wordCount);
    
    if (requiresThinking) {
      setIsThinking(true);
    }

    try {
      // Call GROQ API with conversation history
      const result = await groqService.sendMessage(message, selectedModel, messages);
      const endTime = Date.now();
      const responseTime = endTime - startTime;

      if (result.success) {
        // If deep thinking, wait for timer to complete
        if (requiresThinking) {
          setTimeout(() => {
            setIsThinking(false);
            addAIResponse(result.content, result.model);
          }, 15000);
        } else {
          addAIResponse(result.content, result.model);
        }

        // Record interaction if user is logged in
        if (user?.id && currentChatId) {
          await interactionService.recordChatInteraction(
            user.id,
            currentChatId,
            message,
            result.content,
            selectedModel,
            responseTime
          );
          
          await interactionService.createOrUpdateSession(user.id, currentChatId, selectedModel);
        }
      } else {
        addAIResponse("I apologize, but I'm having trouble processing your request right now. Please try again in a moment.");
      }
    } catch (error) {
      console.log('Error calling GROQ API:', error);
      addAIResponse("Something went wrong. Please try again later.");
    }
  };

  const addAIResponse = (response, modelName = null) => {
    const aiMessage = {
      id: Date.now() + 1,
      content: response,
      isUser: false,
      timestamp: new Date(),
      chatId: currentChatId,
      model: modelName || selectedModel
    };

    const updatedMessages = [...messages, aiMessage];
    setMessages(updatedMessages);
    saveMessages(currentChatId, updatedMessages);
    setIsLoading(false);

    // Update chat message count
    const updatedChats = chats.map(chat => 
      chat.id === currentChatId 
        ? { ...chat, messageCount: updatedMessages.length }
        : chat
    );
    setChats(updatedChats);
    saveChats(updatedChats);
  };

  const handleThinkingComplete = () => {
    setIsThinking(false);
  };

  const handleModelSelect = (model) => {
    setSelectedModel(model.id);
    
    // Update current chat's model
    if (currentChatId) {
      const updatedChats = chats.map(chat => 
        chat.id === currentChatId 
          ? { ...chat, model: model.id }
          : chat
      );
      setChats(updatedChats);
      saveChats(updatedChats);
    }
    
    // Record model selection if user is logged in
    if (user?.id && currentChatId) {
      interactionService.recordModelSelection(user.id, currentChatId, model.id);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    if (currentChatId) {
      localStorage.removeItem(`messages_${currentChatId}`);
    }
  };

  const handleSamplePrompt = (prompt) => {
    handleSendMessage(prompt);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login-screen');
    setIsUserMenuOpen(false);
  };

  // Preview mode notice for unauthenticated users
  const isPreviewMode = !user;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-80' : 'w-0'} lg:w-80 bg-card border-r border-border flex flex-col transition-all duration-300 overflow-hidden`}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Chats</h2>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-accent/10 transition-colors"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
        </div>

        {/* New Chat Button */}
        <div className="p-4">
          <Button
            onClick={createNewChat}
            className="w-full"
            iconName="Plus"
            iconPosition="left"
          >
            New Chat
          </Button>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {chats.length === 0 ? (
            <div className="p-4 text-center">
              <Icon name="MessageSquare" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
              <p className="text-muted-foreground text-sm">No chats yet</p>
              <p className="text-muted-foreground text-xs">Start a new conversation to see your chats here</p>
            </div>
          ) : (
            <div className="space-y-1 p-2">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  className={`group flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                    currentChatId === chat.id
                      ? 'bg-accent/10 border border-accent/20'
                      : 'hover:bg-accent/5'
                  }`}
                  onClick={() => selectChat(chat.id)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {chat.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(chat.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteChat(chat.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-accent/10 transition-all"
                  >
                    <Icon name="Trash2" size={14} color="var(--color-muted-foreground)" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User Profile Section with Dropdown */}
        {user && (
          <div className="p-4 border-t border-border">
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-3 w-full p-2 rounded-lg hover:bg-accent/10 transition-colors"
              >
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-sm font-medium text-foreground truncate">
                    {userProfile?.full_name || user.email?.split('@')[0] || 'User'}
                  </p>
                  <p className="text-xs text-muted-foreground">Free</p>
                </div>
                <Icon name="ChevronDown" size={16} color="var(--color-muted-foreground)" />
              </button>

              {isUserMenuOpen && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-background border border-border rounded-lg shadow-lg py-2 z-50">
                  <div className="px-4 py-2 border-b border-border">
                    <p className="text-sm font-medium text-foreground">
                      {userProfile?.full_name || 'User'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => {
                      navigate('/user-profile');
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10 transition-colors"
                  >
                    My Profile
                  </button>
                  
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors flex items-center gap-2"
                  >
                    <Icon name="LogOut" size={14} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-background border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-accent/10 transition-colors"
              >
                <Icon name="Menu" size={20} />
              </button>
              
              <ModelSelector
                selectedModel={selectedModel}
        onModelSelect={handleModelSelect}
                isMobile={isMobile}
              />
            </div>
            
            <div className="flex items-center space-x-2">
              {currentChatId && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearChat}
                  iconName="Trash2"
                  iconPosition="left"
                >
                  Clear Chat
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Preview Mode Banner */}
        {isPreviewMode && (
          <div className="bg-blue-50 border-b border-blue-200 p-4">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-blue-800">
                <strong>Preview Mode:</strong> You're using Free Premium GPTs without an account. 
                <button
                  onClick={() => navigate('/registration-screen')}
                  className="ml-2 text-blue-600 hover:text-blue-800 font-medium underline"
                >
                  Sign up
                </button> to save chat history and unlock all features.
              </p>
            </div>
          </div>
        )}

        {/* Chat Messages */}
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto"
        >
          {!currentChatId || messages.length === 0 ? (
            <EmptyState
              selectedModel={selectedModel}
              onSamplePrompt={handleSamplePrompt}
              user={user}
            />
          ) : (
            <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message.content}
                  isUser={message.isUser}
                  timestamp={message.timestamp}
                />
              ))}
              
              {isThinking && (
                <ThinkingTimer
                  isVisible={isThinking}
                  onComplete={handleThinkingComplete}
                />
              )}
              
              {isLoading && !isThinking && (
                <MessageBubble
                  message=""
                  isUser={false}
                  timestamp={new Date()}
                  isTyping={true}
                />
              )}
              
              <div ref={messagesEndRef} />
            </div>
          )}
      </div>

        {/* Chat Input - Now integrated into the layout flow */}
        <div className="border-t border-border bg-background">
      <ChatInput
        onSendMessage={handleSendMessage}
        isLoading={isLoading || isThinking}
        selectedModel={selectedModel}
          />
        </div>
      </div>

      {/* Click outside to close user menu */}
      {isUserMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsUserMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default ChatInterface;