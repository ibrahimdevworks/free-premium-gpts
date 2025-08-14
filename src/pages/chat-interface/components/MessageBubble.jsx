import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Icon from '../../../components/AppIcon';

const MessageBubble = ({ message, isUser, timestamp, isTyping = false }) => {
  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  if (isTyping) {
    return (
      <div className="flex items-start space-x-3 mb-6">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
          <Icon name="Bot" size={16} color="white" />
        </div>
        <div className="flex-1">
          <div className="bg-card border border-border rounded-2xl rounded-tl-md px-4 py-3 max-w-3xl">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
              <span className="text-sm text-muted-foreground">AI is thinking...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-start space-x-3 mb-6 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser 
          ? 'bg-gradient-to-br from-secondary to-muted-foreground' 
          : 'bg-gradient-to-br from-primary to-accent'
      }`}>
        <Icon 
          name={isUser ? "User" : "Bot"} 
          size={16} 
          color="white" 
        />
      </div>
      
      <div className="flex-1">
        <div className={`rounded-2xl px-4 py-3 max-w-3xl ${
          isUser 
            ? 'bg-primary text-primary-foreground rounded-tr-md ml-auto' 
            : 'bg-card border border-border rounded-tl-md'
        }`}>
          {isUser ? (
            // User messages remain as plain text
            <div className="whitespace-pre-wrap text-sm leading-relaxed">
              {message}
            </div>
          ) : (
            // AI messages render as markdown
            <div className="prose prose-sm max-w-none dark:prose-invert" style={{
              // Custom CSS to prevent line breaks in numbered headings
              '--tw-prose-headings': 'var(--color-foreground)',
              '--tw-prose-body': 'var(--color-foreground)',
              '--tw-prose-links': 'var(--color-primary)',
              '--tw-prose-bold': 'var(--color-foreground)',
              '--tw-prose-counters': 'var(--color-foreground)',
              '--tw-prose-bullets': 'var(--color-foreground)',
            }}>
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{
                  // Custom styling for different markdown elements
                  h1: ({node, ...props}) => (
                    <h1 className="text-xl font-bold text-foreground mb-3 mt-0" {...props} />
                  ),
                  h2: ({node, ...props}) => (
                    <h2 className="text-lg font-bold text-foreground mb-2 mt-4" {...props} />
                  ),
                  h3: ({node, ...props}) => (
                    <h3 className="text-base font-bold text-foreground mb-2 mt-3" {...props} />
                  ),
                  h4: ({node, ...props}) => (
                    <h4 className="text-sm font-bold text-foreground mb-2 mt-3" {...props} />
                  ),
                  h5: ({node, ...props}) => (
                    <h5 className="text-sm font-semibold text-foreground mb-2 mt-3" {...props} />
                  ),
                  h6: ({node, ...props}) => (
                    <h6 className="text-sm font-semibold text-foreground mb-2 mt-3" {...props} />
                  ),
                  p: ({node, ...props}) => (
                    <p className="text-sm leading-relaxed mb-3 last:mb-0 text-foreground" {...props} />
                  ),
                  ul: ({node, ...props}) => (
                    <ul className="list-disc list-inside mb-3 space-y-1" {...props} />
                  ),
                  ol: ({node, ...props}) => (
                    <ol className="list-decimal list-inside mb-3 space-y-1" style={{ listStylePosition: 'inside' }} {...props} />
                  ),
                  li: ({node, ...props}) => (
                    <li className="text-sm leading-relaxed text-foreground" style={{ display: 'list-item' }} {...props} />
                  ),
                  blockquote: ({node, ...props}) => (
                    <blockquote className="border-l-4 border-primary pl-4 italic text-foreground mb-3" {...props} />
                  ),
                  code: ({node, inline, ...props}) => (
                    inline ? (
                      <code className="bg-muted px-1 py-0.5 rounded text-xs font-mono text-foreground" {...props} />
                    ) : (
                      <code className="block bg-muted p-3 rounded text-xs font-mono overflow-x-auto mb-3 text-foreground" {...props} />
                    )
                  ),
                  pre: ({node, ...props}) => (
                    <pre className="bg-muted p-3 rounded text-xs font-mono overflow-x-auto mb-3 text-foreground" {...props} />
                  ),
                  strong: ({node, ...props}) => (
                    <strong className="font-bold text-foreground" {...props} />
                  ),
                  em: ({node, ...props}) => (
                    <em className="italic text-foreground" {...props} />
                  ),
                  a: ({node, ...props}) => (
                    <a className="text-primary hover:underline" {...props} />
                  ),
                  table: ({node, ...props}) => (
                    <div className="overflow-x-auto mb-3">
                      <table className="min-w-full border border-border rounded-lg" {...props} />
                    </div>
                  ),
                  th: ({node, ...props}) => (
                    <th className="border border-border px-3 py-2 text-left font-semibold bg-muted text-foreground" {...props} />
                  ),
                  td: ({node, ...props}) => (
                    <td className="border border-border px-3 py-2 text-sm text-foreground" {...props} />
                  ),
                  hr: ({node, ...props}) => (
                    <hr className="border-border my-4" {...props} />
                  ),
                }}
              >
                {message}
              </ReactMarkdown>
            </div>
          )}
        </div>
        
        <div className={`text-xs text-muted-foreground mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {formatTime(timestamp)}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;