import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ChatHistoryTab = ({ chatHistory }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModel, setSelectedModel] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const models = [
    { value: 'all', label: 'All Models' },
    { value: 'llama-3.1-70b-versatile', label: 'Llama 3.1 70B' },
    { value: 'llama-3.1-8b-instant', label: 'Llama 3.1 8B' },
    { value: 'mixtral-8x7b-32768', label: 'Mixtral 8x7B' },
    { value: 'gemma-7b-it', label: 'Gemma 7B' }
  ];

  const filteredHistory = chatHistory
    .filter(chat => {
      const matchesSearch = chat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           chat.preview.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesModel = selectedModel === 'all' || chat.model === selectedModel;
      return matchesSearch && matchesModel;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.date) - new Date(a.date);
      }
      return a.title.localeCompare(b.title);
    });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getModelDisplayName = (modelId) => {
    const model = models.find(m => m.value === modelId);
    return model ? model.label : modelId;
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(chatHistory, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chat-history-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="search"
              placeholder="Search chat history..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {models.map(model => (
                <option key={model.value} value={model.value}>
                  {model.label}
                </option>
              ))}
            </select>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="date">Sort by Date</option>
              <option value="title">Sort by Title</option>
            </select>
            
            <Button
              variant="outline"
              onClick={handleExportData}
              iconName="Download"
              iconPosition="left"
            >
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Chat History List */}
      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <Icon name="MessageSquare" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No chat history found</h3>
            <p className="text-muted-foreground">
              {searchTerm || selectedModel !== 'all' ?'Try adjusting your search or filter criteria' :'Start a conversation to see your chat history here'
              }
            </p>
          </div>
        ) : (
          filteredHistory.map((chat) => (
            <div key={chat.id} className="bg-card border border-border rounded-lg p-6 breathing-card">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-medium text-foreground line-clamp-1">
                      {chat.title}
                    </h3>
                    <span className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                      {formatDate(chat.date)}
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {chat.preview}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-xs">
                    <div className="flex items-center space-x-1">
                      <Icon name="Bot" size={14} color="var(--color-primary)" />
                      <span className="text-primary font-medium">
                        {getModelDisplayName(chat.model)}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Icon name="MessageCircle" size={14} color="var(--color-muted-foreground)" />
                      <span className="text-muted-foreground">
                        {chat.messageCount} messages
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />
                      <span className="text-muted-foreground">
                        {chat.duration}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Eye"
                    iconPosition="left"
                  >
                    View
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Download"
                    iconPosition="left"
                  >
                    Export
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Trash2"
                    iconPosition="left"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary Stats */}
      {filteredHistory.length > 0 && (
        <div className="bg-muted/50 border border-border rounded-lg p-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <span className="text-muted-foreground">
              Showing {filteredHistory.length} of {chatHistory.length} conversations
            </span>
            
            <div className="flex items-center space-x-4 text-muted-foreground">
              <span>
                Total messages: {chatHistory.reduce((sum, chat) => sum + chat.messageCount, 0)}
              </span>
              <span>
                Models used: {new Set(chatHistory.map(chat => chat.model)).size}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatHistoryTab;